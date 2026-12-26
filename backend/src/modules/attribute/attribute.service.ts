import { Injectable } from "@nestjs/common";
import { SettingsService } from "@/modules/settings";
import { AttributeType } from "@/shared/database";
import type { BulkIdsDto, BulkVisibilityDto } from "@/shared/dto";
import { assertAllFound, assertOwnItems } from "@/shared/errors";
import { assertItemsLocalizedFilled, assertLocalizedFilled, localizedFields } from "@/shared/i18n";
import { toCursorPage, toPrismaPage } from "@/shared/pagination";
import { AttributeError } from "./attribute.errors";
import { toAttributeListItem, toClientAttribute } from "./attribute.mapper";
import { AttributeRepository } from "./attribute.repository";
import type { AttributeListQuery } from "./dto/attribute-list-query.dto";
import type { CreateAttributeDto } from "./dto/create-attribute.dto";
import type { UpdateAttributeDto } from "./dto/update-attribute.dto";
import type { VisibleAttributeQueryDto } from "./dto/visible-attribute-query.dto";

const TYPES_WITH_VALUES: AttributeType[] = [AttributeType.LIST, AttributeType.COLOR];

const UNIT_FIELDS = localizedFields("unit");

@Injectable()
export class AttributeService {
  constructor(
    private readonly attributeRepository: AttributeRepository,
    private readonly settingsService: SettingsService,
  ) {}

  async list(query: AttributeListQuery) {
    const { search, type, isEnabled, isFilterable, sortBy, sortOrder } = query;
    const [rows, total] = await this.attributeRepository.findPage(
      { search, type, isEnabled, isFilterable },
      { sortBy, sortOrder },
      toPrismaPage(query),
    );
    return toCursorPage(rows.map(toAttributeListItem), total, query);
  }

  listOptions() {
    return this.attributeRepository.findOptions();
  }

  async getMetrics() {
    const { total, visible, hidden, filterable } = await this.attributeRepository.countMetrics();
    return { total, status: { visible, hidden }, filterable };
  }

  getById(id: string) {
    return this.getExisting(id);
  }

  async create({ values, ...dto }: CreateAttributeDto) {
    this.assertUnitFits(dto.type, dto);
    this.assertValuesFit(dto.type, values);

    const [{ enabledLocales, defaultLocale }, position] = await Promise.all([
      this.settingsService.getLocales(),
      dto.position ?? this.attributeRepository.getNextPosition(),
    ]);
    assertLocalizedFilled(dto, "name", enabledLocales);
    // У значения обязательно только название на языке по умолчанию: «42» незачем вводить трижды
    assertItemsLocalizedFilled(values, "values", "name", [defaultLocale]);

    return this.attributeRepository.create({ ...dto, position }, values);
  }

  async update(id: string, { values, ...dto }: UpdateAttributeDto) {
    const [{ enabledLocales, defaultLocale }, attribute] = await Promise.all([
      this.settingsService.getLocales(),
      this.getExisting(id),
    ]);

    this.assertUnitFits(attribute.type, dto);
    assertLocalizedFilled({ ...attribute, ...dto }, "name", enabledLocales);

    if (values) {
      this.assertValuesFit(attribute.type, values);
      assertItemsLocalizedFilled(values, "values", "name", [defaultLocale]);
      assertOwnItems(values, attribute.values, "values");
      await this.assertValuesRemovable(attribute.values, values);
    }

    return this.attributeRepository.update(id, dto, values);
  }

  async remove(id: string) {
    await this.bulkDelete({ ids: [id] });
  }

  bulkUpdate({ ids, isEnabled }: BulkVisibilityDto) {
    return this.attributeRepository.transaction(async (client) => {
      assertAllFound(ids, await this.attributeRepository.findIds(ids, client), AttributeError.notFound);
      const { count } = await this.attributeRepository.updateMany(ids, { isEnabled }, client);
      return { count };
    });
  }

  bulkDelete({ ids }: BulkIdsDto) {
    return this.attributeRepository.transaction(async (client) => {
      assertAllFound(ids, await this.attributeRepository.findIds(ids, client), AttributeError.notFound);

      const usedAttributes = await this.attributeRepository.findUsedIds(ids, client);
      if (usedAttributes.length > 0) throw AttributeError.inUse(usedAttributes.map(({ id }) => id));

      const { count } = await this.attributeRepository.deleteMany(ids, client);
      return { count };
    });
  }

  async listVisible({ categoryId, locale: requested }: VisibleAttributeQueryDto) {
    const [locale, attributes] = await Promise.all([
      this.settingsService.resolveLocale(requested),
      this.attributeRepository.findVisible(categoryId),
    ]);
    return attributes.map((attribute) => toClientAttribute(attribute, locale));
  }

  private async getExisting(id: string) {
    const attribute = await this.attributeRepository.findById(id);
    if (!attribute) throw AttributeError.notFound();
    return attribute;
  }

  // Значение, которого нет в новом списке, удаляется, но не из-под товара
  private async assertValuesRemovable(saved: { id: string }[], values: { id?: string }[]) {
    const keptIds = new Set(values.map((value) => value.id));
    const removedIds = saved.map((value) => value.id).filter((id) => !keptIds.has(id));
    if (removedIds.length === 0) return;
    if ((await this.attributeRepository.countUsedValues(removedIds)) > 0) throw AttributeError.valueInUse();
  }

  private assertValuesFit(type: AttributeType, values: { color: string | null }[]) {
    if (!TYPES_WITH_VALUES.includes(type)) {
      if (values.length > 0) throw AttributeError.valuesNotAllowed();
      return;
    }
    if (values.length === 0) throw AttributeError.valuesRequired();

    const isColor = type === AttributeType.COLOR;
    const wrongIndex = values.findIndex(({ color }) => (color !== null) !== isColor);
    if (wrongIndex === -1) return;
    throw isColor ? AttributeError.colorRequired(wrongIndex) : AttributeError.colorNotAllowed(wrongIndex);
  }

  private assertUnitFits(type: AttributeType, dto: Partial<Record<(typeof UNIT_FIELDS)[number], string | null>>) {
    if (type === AttributeType.NUMBER) return;
    const wrongField = UNIT_FIELDS.find((field) => dto[field]);
    if (wrongField) throw AttributeError.unitNotAllowed(wrongField);
  }
}
