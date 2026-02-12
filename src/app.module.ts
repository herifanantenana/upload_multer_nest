import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { ServeStaticModule } from "@nestjs/serve-static";
import { TypeOrmModule } from "@nestjs/typeorm";
import { join } from "path";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { AuthModule } from "./auth/auth.module";
import appConfig from "./config/app.config";
import authConfig from "./config/auth.config";
import databaseConfig from "./config/database.config";
import envValidation from "./config/env.validation";
import { MusicModule } from "./music/music.module";
import { UserModule } from "./users/user.module";

const nodeEnv = process.env.NODE_ENV || "development";

@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: join(process.cwd(), "uploads"),
      serveRoot: "/uploads",
      serveStaticOptions: {
        index: false,
        fallthrough: false,
        redirect: false,
      },
    }),
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: !nodeEnv ? ".env" : `.env.${nodeEnv.trim().toLowerCase()}`,
      load: [appConfig, databaseConfig, authConfig],
      validationSchema: envValidation,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: "postgres",
        autoLoadEntities: configService.get<boolean>(
          "database.autoLoadEntities",
        ),
        synchronize: configService.get<boolean>("database.synchronize"),
        host: configService.get<string>("database.host"),
        port: configService.get<number>("database.port"),
        username: configService.get<string>("database.username"),
        password: configService.get<string>("database.password"),
        database: configService.get<string>("database.name"),
      }),
    }),
    UserModule,
    AuthModule,
    MusicModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
