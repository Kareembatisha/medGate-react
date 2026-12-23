import { AboutHero } from '@modules/about-us/components/about-hero/about-hero';
import { AboutInfo } from '@modules/about-us/components/about-info/about-info';
import { AboutUsSlider } from '@modules/about-us/components/about-us-slider/about-us-slider';
import { OurLocation } from '@modules/about-us/components/our-location/our-location';
import { GetStarted } from '@modules/home/components/get-started/get-started';

export function AboutUsPage() {
  return (
    <>
      <app-about-hero><AboutHero /></app-about-hero>
      <app-about-info><AboutInfo /></app-about-info>
      <app-about-us-slider><AboutUsSlider /></app-about-us-slider>
      <app-our-location><OurLocation /></app-our-location>
      <app-get-started><GetStarted /></app-get-started>
    </>
  );
}
