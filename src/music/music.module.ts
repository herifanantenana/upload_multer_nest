import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { MulterModule } from "@nestjs/platform-express";
import { TypeOrmModule } from "@nestjs/typeorm";
import { MusicFile } from "./entities/music.entity";
import { MusicController } from "./music.controller";
import { MusicService } from "./music.service";

@Module({
  imports: [
    TypeOrmModule.forFeature([MusicFile]),
    MulterModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        dest: configService.get<string>("app.uploadDir"),
      }),
    }),
  ],
  controllers: [MusicController],
  providers: [MusicService],
})
export class MusicModule {}
