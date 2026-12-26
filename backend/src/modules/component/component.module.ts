import { Module } from "@nestjs/common";
import { PictureModule } from "@/modules/picture";
import { SettingsModule } from "@/modules/settings";
import { SecretComponentController } from "./component.controller";
import { ComponentRepository } from "./component.repository";
import { ComponentService } from "./component.service";

@Module({
  imports: [PictureModule, SettingsModule],
  controllers: [SecretComponentController],
  providers: [ComponentService, ComponentRepository],
})
export class ComponentModule {}
