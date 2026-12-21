/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Landing Page Registry
 * Centralizes metadata, navigation, and content for the Opossum Ride Adventure entry point.
 */
export const LandingPageRegistry = {
  id: "landing_page",
  metadata: {
    title: "Opossum Ride Adventure",
    subtitle: "Ride of a Lifetime",
    description: "Wonder if you can go on an adventure by riding an opossum? You just came to the right place!",
    extendedDescription: "Ride an opossum along these paths, and go on an adventure to go through these worlds what you've never encountered before. Jump over obstacles, gobble up ticks, and even take obstacle courses as you fulljoy an opossum ride.",
    monkeyMooseNotice: "A monkey is riding an unpredictable moose that is malicious and it can charge when ANY of these opossums chatter at these hot spots. Well, this monkey has a troop with other monkeys riding moose. Female monkeys ride bull moose, male monkeys ride cow moose.",
    viewOptionsNotice: "There are opossums to choose, and POV and rider views are available."
  },
  navigation: {
    links: [
      { label: "<Back to Fairies Dreams & Fantasy Arcade", url: "https://arcade.fairiesdreamsfantasy.com" },
      { label: "Go To fairiesdreamsfantasy.com", url: "https://fairiesdreamsfantasy.com", border: true },
      { label: "The Fairies Dreams & Fantasy Arcade Blog", url: "https://arcade.fairiesdreamsfantasy.com/Blog", border: true },
      { label: "Browse", url: "https://arcade.fairiesdreamsfantasy.com/Browse", border: true }
    ],
    search: {
      action: "https://arcade.fairiesdreamsfantasy.com/Search_Results",
      placeholder: "Search fairiesdreamsfantasy.com..."
    }
  },
  footer: {
    usefulLinks: [
      { label: "About", url: "https://arcade.fairiesdreamsfantasy.com/About" },
      { label: "Fairies Dreams & Fantasy Support", url: "https://support.fairiesdreamsfantasy.com/arcade" },
      { label: "Disclosure", url: "https://arcade.fairiesdreamsfantasy.com/Disclosure" },
      { label: "Privacy Policy", url: "https://arcade.fairiesdreamsfantasy.com/Privacy_Policy" }
    ],
    copyright: "Opossum Ride Adventure © GPL V3 • CC BY-SA 4.0",
    craftsmanship: "100% Babylon-Free Pure Craftsmanship"
  },
  archiveRegistry: {
    header: "• BETA EDITION DOWNLOADS & ARCHIVE REGISTRY •",
    title: "Beta Edition Of Opossum Ride Adventure Downloads",
    description: "Download the Ready-To-Play offline bundle (always runs without ads and contains no interstitial ads inside), download the special ad-free tester source ZIP without personal ad units, or get the Beta Edition code directly from GitHub.",
    hostedBetaBaseUrl: "https://arcade.fairiesdreamsfantasy.com/Opossum_Ride_Adventure/Beta",
    readyToPlay: {
      label: "Download Ready-To-Play Bundle",
      fileName: "Beta_Edition_Of_Opossum_Ride_Adventure.zip",
      url: "./Beta_Edition_Of_Opossum_Ride_Adventure.zip",
      note: "Offline copy (Beta_Edition_Of_Opossum_Ride_Adventure.zip) — always runs without ads; ad-free with no interstitial ads inside."
    },
    adFreeSource: {
      label: "Download Ad-Free Tester Source ZIP",
      fileName: "Beta_Edition_Of_Opossum_Ride_Adventure_Ad_Free_Source.zip",
      url: "./Beta_Edition_Of_Opossum_Ride_Adventure_Ad_Free_Source.zip",
      note: "Special source archive without Fairies Dreams & Fantasy ad units so testers can insert their own ad code of choice and compile on their own servers."
    },
    githubRepo: {
      label: "Get Beta Code Files on GitHub",
      url: "https://github.com/FairiesDreamsFantasy/Opossum-Ride-Adventure_Beta-Edition",
      note: "Access the official Opossum-Ride-Adventure_Beta-Edition repository to inspect, fork, or compile the Beta Edition source code."
    }
  }
};
