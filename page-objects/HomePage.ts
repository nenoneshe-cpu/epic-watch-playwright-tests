import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {

  readonly movieCarousel: Locator;
  readonly movieCardBigBuckBunny: Locator;
  readonly movieCardElephantDream: Locator;
  readonly movieCardSintel: Locator;
  readonly headerRecommendedForYou: Locator;
  readonly logoutButton: Locator;
  readonly headerBigBuckBunny: Locator;
  readonly movieCardBigBuckBunnyHeader: Locator;
  readonly movieCardBigBuckBunnyReleaseYear: Locator;
  readonly movieCardBigBuckBunnyRating: Locator;
  readonly movieCardBigBuckBunnyDescritpion: Locator;

  constructor(page: Page) {
    super(page);
    this.movieCarousel = page.locator('.carousel');
    this.movieCardBigBuckBunny = page.getByRole('img', { name: 'Big Buck Bunny' })
    this.movieCardBigBuckBunnyHeader = page.getByRole('heading', { name: 'Big Buck Bunny' });
    this.movieCardBigBuckBunnyReleaseYear = page.getByText('Release: 2008');
    this.movieCardBigBuckBunnyRating = page.getByText('Popularity: ⭐⭐⭐⭐⭐').first();
    this.movieCardBigBuckBunnyDescritpion = page.getByText('Animated short film.');
    this.movieCardElephantDream = page.getByRole('img', { name: 'Elephant\'s Dream' })
    this.movieCardSintel = page.getByRole('img', { name: 'Sintel' });
    this.headerRecommendedForYou = page.getByRole('heading', { name: 'Recommended for You' });
    this.logoutButton = page.getByRole('button', { name: 'Logout' })
    this.headerBigBuckBunny = page.getByRole('heading', { name: 'Big Buck Bunny' });
  }

  async navigateToHome() {
    await this.goto('/');
  }

  async verifyCarouselVisible() {
    await expect(this.movieCarousel).toBeVisible();
  }

  async verifyMovieCardBigBuckBunnyVisible(timeout: number = 5000){
    await expect(this.movieCardBigBuckBunny).toBeVisible({ timeout });
  }


  async verifyMovieBigBuckBunnyCardElementsAndText(index: number = 0) {
    await expect(this.movieCardBigBuckBunny).toBeVisible();
    await expect(this.movieCardBigBuckBunnyHeader).toBeVisible();
    await expect(this.movieCardBigBuckBunnyHeader).toHaveText('Big Buck Bunny');
    await expect(this.movieCardBigBuckBunnyReleaseYear).toBeVisible();
    await expect(this.movieCardBigBuckBunnyReleaseYear).toHaveText('Release: 2008');
    await expect(this.movieCardBigBuckBunnyRating).toBeVisible();
    await expect(this.movieCardBigBuckBunnyRating).toHaveText('Popularity: ⭐⭐⭐⭐⭐');
    await expect(this.movieCardBigBuckBunnyDescritpion).toBeVisible();
    await expect(this.movieCardBigBuckBunnyDescritpion).toHaveText('Animated short film.');
  }

  async verifyHeaderText(){
    await expect(this.headerRecommendedForYou).toHaveText('Recommended for You');
  }


  async clickBigBuckBunnyMovie() {
    await this.movieCardBigBuckBunny.click();
  }

  async clickElephantDreamMovie() {
    await this.movieCardElephantDream.click();
  }

  async clickSintelMovie() {
    await this.movieCardSintel.click();
  }

  async verifyLogoutButtonVisible() {
    await expect(this.logoutButton).toBeVisible();
  }


  async clickLogout() {
    await this.logoutButton.click();
  }

  async verifyOnHomePage() {
    expect(this.getUrl()).toContain('home.html');
  }

  async verifyHomePageLoaded(timeout: number = 5000){
    await this.verifyCarouselVisible();
    await this.verifyMovieBigBuckBunnyCardElementsAndText(timeout);
  }

  async pauseOnHomePage() {
    await this.page.pause();
  }
}
