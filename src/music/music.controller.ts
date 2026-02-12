import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { CurrentUser } from "src/auth/decorator/current-user.decorator";
import { JwtGuard } from "src/auth/guard/jwt.guard";
import { User } from "src/users/user.entity";
import {
  coverArtStorage,
  fileSizeLimit,
  imageFileFilter,
  mp3FileFilter,
  musicStorage,
} from "./config/multer.config";
import { MusicResponseDto } from "./dtos/music-response.dto";
import { UploadMusicDto } from "./dtos/upload-music.dto";
import { MusicService } from "./music.service";

@Controller("music")
@UseGuards(JwtGuard)
@UseInterceptors(ClassSerializerInterceptor)
export class MusicController {
  constructor(private readonly musicService: MusicService) {}

  @Post("upload")
  @UseInterceptors(
    FileInterceptor("music", {
      storage: musicStorage,
      fileFilter: mp3FileFilter,
      limits: { fileSize: fileSizeLimit.music },
    }),
  )
  async uploadMusic(
    @UploadedFile() file: Express.Multer.File,
    @Body() uploadMusicDto: UploadMusicDto,
    @CurrentUser() user: User,
  ): Promise<MusicResponseDto> {
    return this.musicService.uploadMusic(file, uploadMusicDto, user);
  }

  @Post(":id/cover")
  @UseInterceptors(
    FileInterceptor("cover", {
      storage: coverArtStorage,
      fileFilter: imageFileFilter,
      limits: { fileSize: fileSizeLimit.coverArt },
    }),
  )
  async uploadCoverArt(
    @Param("id") id: string,
    @UploadedFile() file: Express.Multer.File,
    @CurrentUser() user: User,
  ): Promise<MusicResponseDto> {
    return this.musicService.updateCoverArt(id, file, user);
  }

  @Get()
  async getUserMusic(
    @CurrentUser() user: User,
    @Query("page") page: number = 1,
    @Query("limit") limit: number = 10,
  ): Promise<{
    music: MusicResponseDto[];
    total: number;
    totalPages: number;
    currentPage: number;
  }> {
    const result = await this.musicService.getUserMusic(user.id, page, limit);
    return { ...result, currentPage: page };
  }

  @Get("find/:id")
  async getMusicById(
    @Param("id") id: string,
    @CurrentUser() user: User,
  ): Promise<MusicResponseDto> {
    return this.musicService.getMusicById(id, user.id);
  }

  @Delete(":id")
  async deleteMusic(
    @Param("id") id: string,
    @CurrentUser() user: User,
  ): Promise<{ message: string }> {
    await this.musicService.deleteMusic(id, user.id);
    return { message: "Music file deleted successfully" };
  }
}
