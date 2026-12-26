import { Module } from "@nestjs/common";
import { SettingsModule } from "@/modules/settings";
import { SecretModifierController } from "./modifier.controller";
import { ModifierRepository } from "./modifier.repository";
import { ModifierService } from "./modifier.service";

@Module({
  imports: [SettingsModule],
  controllers: [SecretModifierController],
  providers: [ModifierService, ModifierRepository],
})
export class ModifierModule {}
