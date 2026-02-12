import { BadRequestException, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import * as fs from "fs";
import path from "path";
import { User } from "src/users/user.entity";
import { Repository } from "typeorm";
import { MusicResponseDto } from "./dtos/music-response.dto";
import { UploadMusicDto } from "./dtos/upload-music.dto";
import { MusicFile } from "./entities/music.entity";

@Injectable()
export class MusicService {
  constructor(
    @InjectRepository(MusicFile)
    private readonly musicFileRepository: Repository<MusicFile>,
  ) {}

  async uploadMusic(
    file: Express.Multer.File,
    uploadMusicDto: UploadMusicDto,
    user: User,
  ) {
    if (!file) {
      throw new BadRequestException("No file provided");
    }

    if (!fs.existsSync(file.path)) {
      throw new BadRequestException("Uploaded file not found on server");
    }

    try {
      const musicFile = this.musicFileRepository.create({
        fileName: file.filename,
        originalName: file.originalname,
        title:
          uploadMusicDto.title || this.extractTitleFromFileName(file.filename),
        artist: uploadMusicDto.artist || "Unknown Artist",
        album: uploadMusicDto.album || "Unknown Album",
        genre: uploadMusicDto.genre || "Unknown Genre",
        year: uploadMusicDto.year || new Date().getFullYear(),
        size: file.size,
        format: "mp3",
        filePath: file.path,
        user: user,
        userId: user.id,
      });

      const savedMusic = await this.musicFileRepository.save(musicFile);
      return new MusicResponseDto(savedMusic);
    } catch (error) {
      if (file && fs.existsSync(file.path)) {
        fs.unlinkSync(file.path);
      }

      throw error;
    }
  }

  async updateCoverArt(musicId: string, file: Express.Multer.File, user: User) {
    if (!file || !fs.existsSync(file.path)) {
      throw new BadRequestException(
        "No cover art file provided or file not found",
      );
    }

    const music = await this.musicFileRepository.findOne({
      where: { id: musicId, userId: user.id },
    });

    if (!music) {
      fs.unlinkSync(file.path);
      throw new BadRequestException("Music file not found or access denied");
    }

    try {
      if (music.coverArt && fs.existsSync(music.coverArt)) {
        fs.unlinkSync(music.coverArt);
      }

      music.coverArt = file.path;
      const updatedMusic = await this.musicFileRepository.save(music);
      return new MusicResponseDto(updatedMusic);
    } catch (error) {
      if (file && fs.existsSync(file.path)) {
        fs.unlinkSync(file.path);
      }
      throw error;
    }
  }

  async getUserMusic(
    userId: string,
    _page: number = 1,
    _limit: number = 10,
  ): Promise<{ music: MusicResponseDto[]; total: number; totalPages: number }> {
    const skip = (_page - 1) * _limit;
    const [musicFiles, total] = await this.musicFileRepository.findAndCount({
      where: { userId },
      order: { createdAt: "DESC" },
      skip,
      take: _limit,
    });

    const musicDtos = musicFiles.map((music) => new MusicResponseDto(music));
    const totalPages = Math.ceil(total / _limit);
    return { music: musicDtos, total, totalPages };
  }

  async getMusicById(id: string, userId: string): Promise<MusicResponseDto> {
    const musicFile = await this.musicFileRepository.findOne({
      where: { id, userId },
    });
    if (!musicFile) {
      throw new BadRequestException("Music file not found or access denied");
    }
    return new MusicResponseDto(musicFile);
  }

  async deleteMusic(id: string, userId: string) {
    const musicFile = await this.musicFileRepository.findOne({
      where: { id, userId },
    });

    if (!musicFile) {
      throw new BadRequestException("Music file not found or access denied");
    }
    if (fs.existsSync(musicFile.filePath)) {
      fs.unlinkSync(musicFile.filePath);
    }

    if (musicFile.coverArt && fs.existsSync(musicFile.coverArt)) {
      fs.unlinkSync(musicFile.coverArt);
    }

    await this.musicFileRepository.delete(id);
  }

  private extractTitleFromFileName(fileName: string): string {
    const nameWithExt = path.parse(fileName).name;
    const cleanName = nameWithExt
      .replace(/^\d+_/, "")
      .replace(/_/g, " ")
      .trim();
    return cleanName
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }
}
