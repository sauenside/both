import { Module } from "@nestjs/common";
import { SettingsModule } from "@/modules/settings";
import { SecretLabelController } from "./label.controller";
import { LabelRepository } from "./label.repository";
import { LabelService } from "./label.service";

@Module({
  imports: [SettingsModule],
  controllers: [SecretLabelController],
  providers: [LabelService, LabelRepository],
})
export class LabelModule {}
