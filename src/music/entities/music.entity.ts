import { User } from "src/users/user.entity";
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";

@Entity("music_files")
export class MusicFile {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  fileName: string;

  @Column()
  originalName: string;

  @Column()
  artist: string;

  @Column({ nullable: true })
  title: string;

  @Column({ nullable: true })
  album: string;

  @Column({ nullable: true })
  year: number;

  @Column({ nullable: true })
  genre: string;

  @Column({ type: "decimal", precision: 10, scale: 2, nullable: true })
  duration: number;

  @Column()
  size: number;

  @Column({ default: "	mp3" })
  format: string;

  @Column({ nullable: true })
  bitrate: number;

  @Column({ nullable: true })
  sampleRate: number;

  @Column()
  filePath: string;

  @Column()
  musicUrl: string;

  @Column({ nullable: true })
  coverArt: string;

  @Column({ nullable: true })
  coverArtUrl: string;

  @Column()
  userId: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToOne(() => User, (user) => user.id, { onDelete: "CASCADE" })
  @JoinColumn({ name: "userId" })
  user: User;
}
