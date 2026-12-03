(function (root) {
  'use strict';

  const catalog = {
    nilfIllustratedActionFrame: 'visual-art/quest-packages/illustrated-action-b01-open.svg',
    assignments: { baron: '02', witch: '03', 'wandering-in-the-dark': '04', 'magic-lamp': '05', 'ladies-of-the-wood': '06' },
    packages: {
      '02': {
        textButton: 'visual-art/standard-text/set-01/02.webp',
        disclosureClosed: 'visual-art/disclosures/02-closed.webp',
        disclosureOpen: 'visual-art/disclosures/02-open.webp',
        frameCrown: 'visual-art/quest-packages/frame-02-crown-palette.svg',
        frameFoot: 'visual-art/quest-packages/frame-02-foot-palette.svg',
        frameRailLeft: 'visual-art/quest-packages/frame-02-rail-left-palette.svg',
        frameRailRight: 'visual-art/quest-packages/frame-02-rail-right-palette.svg',
        illustratedActionFrame: 'visual-art/quest-packages/illustrated-action-b02.svg',
        objectiveOpen: 'visual-art/quest-packages/objective-02-open.svg',
        objectiveDone: 'visual-art/quest-packages/objective-02-done.svg',
        warningStamp: 'visual-art/quest-packages/warning-stamps-approved.webp'
      },
      '03': {
        textButton: 'visual-art/standard-text/set-01/03.webp',
        disclosureClosed: 'visual-art/disclosures/03-closed.webp',
        disclosureOpen: 'visual-art/disclosures/03-open.webp',
        frameCrown: 'visual-art/quest-packages/frame-03-hawthorn-crown.webp',
        frameFoot: 'visual-art/quest-packages/frame-03-hawthorn-foot.webp',
        frameRailLeft: 'visual-art/quest-packages/frame-03-hawthorn-rail-left.webp',
        frameRailRight: 'visual-art/quest-packages/frame-03-hawthorn-rail-right.webp',
        illustratedActionFrame: 'visual-art/quest-packages/illustrated-action-b03-trimmed.svg',
        objectiveOpen: 'visual-art/quest-packages/objective-03-open.svg',
        objectiveDone: 'visual-art/quest-packages/objective-03-done.svg',
        warningStamp: 'visual-art/quest-packages/warning-03.svg'
      },
      '04': {
        textButton: 'visual-art/standard-text/set-01/04.webp',
        disclosureClosed: 'visual-art/disclosures/04-closed.webp',
        disclosureOpen: 'visual-art/disclosures/04-open.webp',
        frameCrown: 'visual-art/quest-packages/frame-04-crown.svg',
        frameFoot: 'visual-art/quest-packages/frame-04-foot.svg',
        frameRailLeft: 'visual-art/quest-packages/frame-04-rail-left.svg',
        frameRailRight: 'visual-art/quest-packages/frame-04-rail-right.svg',
        illustratedActionFrame: 'visual-art/quest-packages/illustrated-action-b04.svg',
        objectiveOpen: 'visual-art/quest-packages/objective-04-open.svg',
        objectiveDone: 'visual-art/quest-packages/objective-04-done.svg',
        warningStamp: 'visual-art/quest-packages/warning-04.svg'
      },
      '05': {
        textButton: 'visual-art/standard-text/set-01/05.webp',
        disclosureClosed: 'visual-art/disclosures/05-closed.webp',
        disclosureOpen: 'visual-art/disclosures/05-open.webp',
        frameCrown: 'visual-art/quest-packages/frame-05-crown-open.webp',
        frameFoot: 'visual-art/quest-packages/frame-05-foot-open.webp',
        frameRailLeft: 'visual-art/quest-packages/frame-05-rail-left-open.webp',
        frameRailRight: 'visual-art/quest-packages/frame-05-rail-right-open.webp',
        illustratedActionFrame: 'visual-art/quest-packages/illustrated-action-b05-open.svg',
        objectiveOpen: 'visual-art/quest-packages/objective-05-open.svg',
        objectiveDone: 'visual-art/quest-packages/objective-05-done.svg',
        warningStamp: 'visual-art/quest-packages/warning-05.svg'
      },
      '06': {
        textButton: 'visual-art/standard-text/set-01/06.webp',
        disclosureClosed: 'visual-art/disclosures/06-closed.webp',
        disclosureOpen: 'visual-art/disclosures/06-open.webp',
        frameCrown: 'visual-art/quest-packages/frame-01-crown-open.webp',
        frameFoot: 'visual-art/quest-packages/frame-01-foot-open.webp',
        frameRailLeft: 'visual-art/quest-packages/frame-01-rail-left-open.webp',
        frameRailRight: 'visual-art/quest-packages/frame-01-rail-right-open.webp',
        illustratedActionFrame: 'visual-art/quest-packages/illustrated-action-b06-open.svg',
        objectiveOpen: 'visual-art/quest-packages/objective-06-open.svg',
        objectiveDone: 'visual-art/quest-packages/objective-06-done.svg',
        warningStamp: 'visual-art/quest-packages/warning-06.svg'
      }
    }
  };

  if (typeof module === 'object' && module.exports) module.exports = catalog;
  else root.PhoenixVelenAssetPackages = catalog;
})(globalThis);
