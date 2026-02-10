import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class PlayerPage extends BasePage {

  readonly videoPlayer: Locator;
  readonly backButton: Locator;

  constructor(page: Page) {
    super(page);
    this.videoPlayer = page.locator('#videoPlayer');
    this.backButton = page.getByRole('button', { name: '← Back' });
  }

 
  async navigateToPlayer() {
    await this.goto('http://localhost:8000/player.html');
  }

 
  async verifyPlayerVisible() {
    await expect(this.videoPlayer).toBeVisible();
  }

 
  async verifyBackButtonVisible() {
    await expect(this.backButton).toBeVisible();
  }


  async clickBack() {
    await this.backButton.click();
  }

  async verifyOnPlayerPage() {
    expect(this.getUrl()).toContain('player.html');
  }


  async getSelectedVideoUrl() {
    return await this.getLocalStorage('selectedVideo');
  }


  async verifyVideoLoaded() {
    const selectedVideo = await this.getSelectedVideoUrl();
    expect(selectedVideo).toBeTruthy();
    expect(selectedVideo).toContain('.mp4');
  }


  async getVideoAutoplay() {
    return await this.videoPlayer.evaluate((video: HTMLVideoElement) => {
      return video.autoplay;
    });
  }

  async getVideoControls() {
    return await this.videoPlayer.evaluate((video: HTMLVideoElement) => {
      return video.controls;
    });
  }

  async getVideoSrc() {
    return await this.videoPlayer.evaluate((video: HTMLVideoElement) => {
      return video.src;
    });
  }


  async verifyVideoAutoplay() {
    const hasAutoplay = await this.getVideoAutoplay();
    expect(hasAutoplay).toBe(true);
  }

 
  async verifyVideoControls() {
    const hasControls = await this.getVideoControls();
    expect(hasControls).toBe(true);
  }

 
  async verifyVideoSource() {
    const videoSrc = await this.getVideoSrc();
    expect(videoSrc).toContain('.mp4');
  }

  async verifyPlayerLoaded() {
    await this.verifyPlayerVisible();
    await this.verifyVideoLoaded();
    await this.verifyVideoAutoplay();
    await this.verifyVideoControls();
    await this.verifyVideoSource();
  }
}
