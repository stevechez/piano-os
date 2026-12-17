import type { ComponentType } from "react";
import type { LessonInteractionProps } from "./WelcomeInteraction";
import { WelcomeInteraction } from "./WelcomeInteraction";
import { PatternMachineInteraction } from "./PatternMachineInteraction";
import { FirstChordInteraction } from "./FirstChordInteraction";
import { ChordsCreateSongsInteraction } from "./ChordsCreateSongsInteraction";
import { FirstSongInteraction } from "./FirstSongInteraction";
import { BlackKeyPairsInteraction } from "./BlackKeyPairsInteraction";
import { BlackKeyTripletsInteraction } from "./BlackKeyTripletsInteraction";
import { FindingNotesInteraction } from "./FindingNotesInteraction";
import { OctavePairInteraction } from "./OctavePairInteraction";
import { FifthPairInteraction } from "./FifthPairInteraction";
import { MajorScaleInteraction } from "./MajorScaleInteraction";
import { BuildGMajorInteraction } from "./BuildGMajorInteraction";
import { BuildAMajorInteraction } from "./BuildAMajorInteraction";
import { BuildAMinorInteraction } from "./BuildAMinorInteraction";
import { PracticeDMajorInteraction } from "./PracticeDMajorInteraction";
import { PracticeEMinorInteraction } from "./PracticeEMinorInteraction";
import { PracticeCMinorInteraction } from "./PracticeCMinorInteraction";
import { SmoothChangeCMajorInteraction } from "./SmoothChangeCMajorInteraction";
import { SmoothChangeAMinorInteraction } from "./SmoothChangeAMinorInteraction";
import { RhythmTapInteraction } from "./RhythmTapInteraction";
import { RecognizingPatternInteraction } from "./RecognizingPatternInteraction";
import { TwoHandsInteraction } from "./TwoHandsInteraction";
import { DynamicsInteraction } from "./DynamicsInteraction";
import { FirstCompleteSongInteraction } from "./FirstCompleteSongInteraction";
import { LandmarkRecallInteraction } from "./LandmarkRecallInteraction";
import { ModuleReviewInteraction } from "./ModuleReviewInteraction";
import { ChordInversionsInteraction } from "./ChordInversionsInteraction";
import { AddingAFillInteraction } from "./AddingAFillInteraction";
import { CreateYourIntroInteraction } from "./CreateYourIntroInteraction";
import { ChooseYourRhythmInteraction } from "./ChooseYourRhythmInteraction";
import { MajorOrMinorEarInteraction } from "./MajorOrMinorEarInteraction";
import { PlayByEarInteraction } from "./PlayByEarInteraction";
import { ArrangeItYourWayInteraction } from "./ArrangeItYourWayInteraction";
import { YourMusicalVoiceInteraction } from "./YourMusicalVoiceInteraction";
import { BuildG7Interaction } from "./BuildG7Interaction";
import { ResolveToCMajorInteraction } from "./ResolveToCMajorInteraction";
import { BuildCSus4Interaction } from "./BuildCSus4Interaction";
import { DiatonicChordsInteraction } from "./DiatonicChordsInteraction";
import { TwoFiveOneInteraction } from "./TwoFiveOneInteraction";
import { SeventhInversionsInteraction } from "./SeventhInversionsInteraction";
import { ViChordInteraction } from "./ViChordInteraction";
import { RicherArrangementInteraction } from "./RicherArrangementInteraction";
import { NewHarmonicVocabularyInteraction } from "./NewHarmonicVocabularyInteraction";
import { BrokenChordsInteraction } from "./BrokenChordsInteraction";
import { AlternatingBassInteraction } from "./AlternatingBassInteraction";
import { VerseAndChorusInteraction } from "./VerseAndChorusInteraction";
import { HarmonizingMelodyInteraction } from "./HarmonizingMelodyInteraction";
import { OomPahPatternInteraction } from "./OomPahPatternInteraction";
import { FillingTheSpaceInteraction } from "./FillingTheSpaceInteraction";
import { FullArrangementInteraction } from "./FullArrangementInteraction";
import { AccompanyAnyoneInteraction } from "./AccompanyAnyoneInteraction";
import { CallAndResponseInteraction } from "./CallAndResponseInteraction";
import { SafetyNetScaleInteraction } from "./SafetyNetScaleInteraction";
import { QuestionAndAnswerInteraction } from "./QuestionAndAnswerInteraction";
import { RhythmicVariationInteraction } from "./RhythmicVariationInteraction";
import { AddingAnOrnamentInteraction } from "./AddingAnOrnamentInteraction";
import { ImprovisingOverProgressionInteraction } from "./ImprovisingOverProgressionInteraction";
import { TwoIdeasBackToBackInteraction } from "./TwoIdeasBackToBackInteraction";
import { YouAreAlreadyImprovisingInteraction } from "./YouAreAlreadyImprovisingInteraction";
import { ChoosingYourChordsInteraction } from "./ChoosingYourChordsInteraction";
import { YourVerseInteraction } from "./YourVerseInteraction";
import { YourChorusInteraction } from "./YourChorusInteraction";
import { AddingAMelodyInteraction } from "./AddingAMelodyInteraction";
import { ASimpleEndingInteraction } from "./ASimpleEndingInteraction";
import { VerseIntoChorusInteraction } from "./VerseIntoChorusInteraction";
import { NamingYourSoundInteraction } from "./NamingYourSoundInteraction";
import { YouWroteASongInteraction } from "./YouWroteASongInteraction";
import { ChordFromNextDoorInteraction } from "./ChordFromNextDoorInteraction";
import { HearingTheDifferenceInteraction } from "./HearingTheDifferenceInteraction";
import { ChordFromFurtherAwayInteraction } from "./ChordFromFurtherAwayInteraction";
import { BuildingBorrowedChordInteraction } from "./BuildingBorrowedChordInteraction";
import { BorrowingInProgressionInteraction } from "./BorrowingInProgressionInteraction";
import { ReharmonizingYourEndingInteraction } from "./ReharmonizingYourEndingInteraction";
import { WhenToBorrowInteraction } from "./WhenToBorrowInteraction";
import { HearOutsideKeyNowInteraction } from "./HearOutsideKeyNowInteraction";
import { OneNoteChangesEverythingInteraction } from "./OneNoteChangesEverythingInteraction";
import { BuildingMixolydianScaleInteraction } from "./BuildingMixolydianScaleInteraction";
import { MixolydianVampInteraction } from "./MixolydianVampInteraction";
import { NewSafetyNetInteraction } from "./NewSafetyNetInteraction";
import { SameChordsDifferentMoodInteraction } from "./SameChordsDifferentMoodInteraction";
import { GroovingInMixolydianInteraction } from "./GroovingInMixolydianInteraction";
import { EndingOnTheRootInteraction } from "./EndingOnTheRootInteraction";
import { HearInMoreThanOneColorInteraction } from "./HearInMoreThanOneColorInteraction";
import { ThirdSectionBridgeInteraction } from "./ThirdSectionBridgeInteraction";
import { BridgeIntoChorusInteraction } from "./BridgeIntoChorusInteraction";
import { ColorForBridgeInteraction } from "./ColorForBridgeInteraction";
import { YourSoloSectionInteraction } from "./YourSoloSectionInteraction";
import { VerseIntoBridgeInteraction } from "./VerseIntoBridgeInteraction";
import { LandingSomewhereUnexpectedInteraction } from "./LandingSomewhereUnexpectedInteraction";
import { PerformingWithIntentionInteraction } from "./PerformingWithIntentionInteraction";
import { CompletePerformanceInteraction } from "./CompletePerformanceInteraction";
import { WhichIntervalIsItInteraction } from "./WhichIntervalIsItInteraction";
import { WiderIntervalsInteraction } from "./WiderIntervalsInteraction";
import { TriadOrSuspendedInteraction } from "./TriadOrSuspendedInteraction";
import { BorrowedOrDiatonicInteraction } from "./BorrowedOrDiatonicInteraction";
import { MajorOrMixolydianInteraction } from "./MajorOrMixolydianInteraction";
import { SteadyOrSyncopatedInteraction } from "./SteadyOrSyncopatedInteraction";
import { YourOwnChordByEarInteraction } from "./YourOwnChordByEarInteraction";
import { YouCanHearItNowInteraction } from "./YouCanHearItNowInteraction";
import { SameShapeNewStartingPointInteraction } from "./SameShapeNewStartingPointInteraction";
import { BuildingInGMajorInteraction } from "./BuildingInGMajorInteraction";
import { ProgressionMovedInteraction } from "./ProgressionMovedInteraction";
import { WhichKeyFitsYourVoiceInteraction } from "./WhichKeyFitsYourVoiceInteraction";
import { SamePatternNewKeyInteraction } from "./SamePatternNewKeyInteraction";
import { BorrowedChordTransposedInteraction } from "./BorrowedChordTransposedInteraction";
import { SongInNewKeyInteraction } from "./SongInNewKeyInteraction";
import { PlayAnywhereNowInteraction } from "./PlayAnywhereNowInteraction";
import { SameFourChordsNewHomeInteraction } from "./SameFourChordsNewHomeInteraction";
import { MinorHomeProgressionInteraction } from "./MinorHomeProgressionInteraction";
import { MinorIvChordInteraction } from "./MinorIvChordInteraction";
import { BuildingNaturalVInteraction } from "./BuildingNaturalVInteraction";
import { StrongerPullInteraction } from "./StrongerPullInteraction";
import { SoloInMinorKeyInteraction } from "./SoloInMinorKeyInteraction";
import { ChoosingYourHomeInteraction } from "./ChoosingYourHomeInteraction";
import { TwoHomesNowInteraction } from "./TwoHomesNowInteraction";
import { ChoosingMinorChordsInteraction } from "./ChoosingMinorChordsInteraction";
import { MinorVerseInteraction } from "./MinorVerseInteraction";
import { MinorChorusInteraction } from "./MinorChorusInteraction";
import { MelodyInMinorInteraction } from "./MelodyInMinorInteraction";
import { MinorEndingInteraction } from "./MinorEndingInteraction";
import { VerseIntoMinorChorusInteraction } from "./VerseIntoMinorChorusInteraction";
import { NamingMinorSoundInteraction } from "./NamingMinorSoundInteraction";
import { WroteSecondSongInteraction } from "./WroteSecondSongInteraction";
import { WhatAChartLooksLikeInteraction } from "./WhatAChartLooksLikeInteraction";
import { RepeatedChordsInteraction } from "./RepeatedChordsInteraction";
import { ReadingSeventhsSuspensionsInteraction } from "./ReadingSeventhsSuspensionsInteraction";
import { SightReadingNewChartInteraction } from "./SightReadingNewChartInteraction";
import { ChartInNewKeyInteraction } from "./ChartInNewKeyInteraction";
import { ReadingOwnSongChartInteraction } from "./ReadingOwnSongChartInteraction";
import { MinorChartInteraction } from "./MinorChartInteraction";
import { ReadAnythingNowInteraction } from "./ReadAnythingNowInteraction";
import { ChordBunchedTogetherInteraction } from "./ChordBunchedTogetherInteraction";
import { BuildingSpreadVoicingInteraction } from "./BuildingSpreadVoicingInteraction";
import { SpreadingMinorChordInteraction } from "./SpreadingMinorChordInteraction";
import { EndingOnSpreadChordInteraction } from "./EndingOnSpreadChordInteraction";
import { SpreadingOwnChorusInteraction } from "./SpreadingOwnChorusInteraction";
import { SpreadVoicingByEarInteraction } from "./SpreadVoicingByEarInteraction";
import { PlayingSpreadChordInteraction } from "./PlayingSpreadChordInteraction";
import { FillTheRoomNowInteraction } from "./FillTheRoomNowInteraction";
import { SteadierBeatInteraction } from "./SteadierBeatInteraction";
import { FasterBeatInteraction } from "./FasterBeatInteraction";
import { CountingYourselfInInteraction } from "./CountingYourselfInInteraction";
import { SteadyOrRushedInteraction } from "./SteadyOrRushedInteraction";
import { PracticingSlowInteraction } from "./PracticingSlowInteraction";
import { YourTempoYourChoiceInteraction } from "./YourTempoYourChoiceInteraction";
import { KeepingTimeOwnSongInteraction } from "./KeepingTimeOwnSongInteraction";
import { CanKeepTimeNowInteraction } from "./CanKeepTimeNowInteraction";
import { BluesThreeChordsInteraction } from "./BluesThreeChordsInteraction";
import { BuildingDominantSeventhInteraction } from "./BuildingDominantSeventhInteraction";
import { FirstFourBarsInteraction } from "./FirstFourBarsInteraction";
import { TheTurnaroundInteraction } from "./TheTurnaroundInteraction";
import { BluesShuffleInteraction } from "./BluesShuffleInteraction";
import { SoloingOverBluesInteraction } from "./SoloingOverBluesInteraction";
import { TheFullFormInteraction } from "./TheFullFormInteraction";
import { PlayTheBluesNowInteraction } from "./PlayTheBluesNowInteraction";
import { CountingToThreeInteraction } from "./CountingToThreeInteraction";
import { WaltzBassPatternInteraction } from "./WaltzBassPatternInteraction";
import { OwnSongWaltzTimeInteraction } from "./OwnSongWaltzTimeInteraction";
import { FullWaltzMeasureInteraction } from "./FullWaltzMeasureInteraction";
import { ThreeOrFourInteraction } from "./ThreeOrFourInteraction";
import { WaltzingMinorKeyInteraction } from "./WaltzingMinorKeyInteraction";
import { LongerWaltzPatternInteraction } from "./LongerWaltzPatternInteraction";
import { PlayInThreeNowInteraction } from "./PlayInThreeNowInteraction";
import { ReadingTheBluesInteraction } from "./ReadingTheBluesInteraction";
import { ReadingSpreadVoicingsInteraction } from "./ReadingSpreadVoicingsInteraction";
import { ReadingTwoFiveOneInteraction } from "./ReadingTwoFiveOneInteraction";
import { ReadingBorrowedTurnInteraction } from "./ReadingBorrowedTurnInteraction";
import { ReadingMixolydianVampInteraction } from "./ReadingMixolydianVampInteraction";
import { ReadingSecondSongInteraction } from "./ReadingSecondSongInteraction";
import { ReadingMinorCadenceInteraction } from "./ReadingMinorCadenceInteraction";
import { ReadAnythingStillInteraction } from "./ReadAnythingStillInteraction";
import { OneStepAwayInteraction } from "./OneStepAwayInteraction";
import { FirstFewStepsInteraction } from "./FirstFewStepsInteraction";
import { TwoStepsAwayInteraction } from "./TwoStepsAwayInteraction";
import { GettingFurtherAwayInteraction } from "./GettingFurtherAwayInteraction";
import { BorrowedOnCircleInteraction } from "./BorrowedOnCircleInteraction";
import { FindingYourWayHomeInteraction } from "./FindingYourWayHomeInteraction";
import { ChartingTheCircleInteraction } from "./ChartingTheCircleInteraction";
import { SeeTheMapNowInteraction } from "./SeeTheMapNowInteraction";
import { MajorMinorTwinsInteraction } from "./MajorMinorTwinsInteraction";
import { GMajorMinorTwinInteraction } from "./GMajorMinorTwinInteraction";
import { DMajorMinorTwinInteraction } from "./DMajorMinorTwinInteraction";
import { BuildingBMinorInteraction } from "./BuildingBMinorInteraction";
import { WalkingInnerRingInteraction } from "./WalkingInnerRingInteraction";
import { MajorHomeOrMinorHomeInteraction } from "./MajorHomeOrMinorHomeInteraction";
import { ReadingInnerRingInteraction } from "./ReadingInnerRingInteraction";
import { KnowWholeCircleNowInteraction } from "./KnowWholeCircleNowInteraction";
import { BuildingBDiminishedInteraction } from "./BuildingBDiminishedInteraction";
import { MajorMinorDiminishedInteraction } from "./MajorMinorDiminishedInteraction";
import { HidingInsideG7Interaction } from "./HidingInsideG7Interaction";
import { LeadingToneCadenceInteraction } from "./LeadingToneCadenceInteraction";
import { DiminishedOrNotInteraction } from "./DiminishedOrNotInteraction";
import { ViiForFiveInteraction } from "./ViiForFiveInteraction";
import { ReadingADiminishedChordInteraction } from "./ReadingADiminishedChordInteraction";
import { YouKnowAllSevenChordsInteraction } from "./YouKnowAllSevenChordsInteraction";
import { BuildingEMinorAsThreeInteraction } from "./BuildingEMinorAsThreeInteraction";
import { TwoUnderstudiesForHomeInteraction } from "./TwoUnderstudiesForHomeInteraction";
import { IiiIntoFourInteraction } from "./IiiIntoFourInteraction";
import { IiiIntoSixInteraction } from "./IiiIntoSixInteraction";
import { HomeSoftenedOrNotInteraction } from "./HomeSoftenedOrNotInteraction";
import { ReadingTheWholeFamilyInteraction } from "./ReadingTheWholeFamilyInteraction";
import { SameChordDifferentJobInteraction } from "./SameChordDifferentJobInteraction";
import { KnowTheWholeFamilyNowInteraction } from "./KnowTheWholeFamilyNowInteraction";
import { ChoosingYourThirdChordsInteraction } from "./ChoosingYourThirdChordsInteraction";
import { YourThirdVerseInteraction } from "./YourThirdVerseInteraction";
import { YourThirdChorusInteraction } from "./YourThirdChorusInteraction";
import { AddingAThirdMelodyInteraction } from "./AddingAThirdMelodyInteraction";
import { ADiminishedEndingInteraction } from "./ADiminishedEndingInteraction";
import { ThirdVerseIntoChorusInteraction } from "./ThirdVerseIntoChorusInteraction";
import { NamingYourThirdSoundInteraction } from "./NamingYourThirdSoundInteraction";
import { YouWroteAThirdSongInteraction } from "./YouWroteAThirdSongInteraction";
import { OneKeyAwayInteraction } from "./OneKeyAwayInteraction";
import { WhereTheTwoKeysMeetInteraction } from "./WhereTheTwoKeysMeetInteraction";
import { SameKeyOrNewKeyInteraction } from "./SameKeyOrNewKeyInteraction";
import { HowFarIsTooFarInteraction } from "./HowFarIsTooFarInteraction";
import { ComparingKeyChangeEndingsInteraction } from "./ComparingKeyChangeEndingsInteraction";
import { ReadingAKeyChangeInteraction } from "./ReadingAKeyChangeInteraction";
import { MelodyAcrossTheChangeInteraction } from "./MelodyAcrossTheChangeInteraction";
import { YouCanChangeKeysNowInteraction } from "./YouCanChangeKeysNowInteraction";
import { BuildingVOfVInteraction } from "./BuildingVOfVInteraction";
import { TwoRoadsToGInteraction } from "./TwoRoadsToGInteraction";
import { SecondaryDominantCadenceInteraction } from "./SecondaryDominantCadenceInteraction";
import { SharperThanTwoFiveOneInteraction } from "./SharperThanTwoFiveOneInteraction";
import { HearingTheSecondaryDominantInteraction } from "./HearingTheSecondaryDominantInteraction";
import { ReadingASecondaryDominantInteraction } from "./ReadingASecondaryDominantInteraction";
import { ASharperEndingForYourSongInteraction } from "./ASharperEndingForYourSongInteraction";
import { YouCanSharpenAnyCadenceNowInteraction } from "./YouCanSharpenAnyCadenceNowInteraction";
import { ChoosingYourFourthChordsInteraction } from "./ChoosingYourFourthChordsInteraction";
import { YourFourthVerseInteraction } from "./YourFourthVerseInteraction";
import { YourFourthChorusInteraction } from "./YourFourthChorusInteraction";
import { AMelodyRolledInSixInteraction } from "./AMelodyRolledInSixInteraction";
import { AFourthSharpenedEndingInteraction } from "./AFourthSharpenedEndingInteraction";
import { FourthVerseIntoChorusInteraction } from "./FourthVerseIntoChorusInteraction";
import { NamingYourFourthSoundInteraction } from "./NamingYourFourthSoundInteraction";
import { YouWroteAFourthSongInteraction } from "./YouWroteAFourthSongInteraction";
import { SixThatFeelsLikeTwoInteraction } from "./SixThatFeelsLikeTwoInteraction";
import { ARollingBassPatternInteraction } from "./ARollingBassPatternInteraction";
import { OwnSongRolledInSixInteraction } from "./OwnSongRolledInSixInteraction";
import { FullSixEightMeasureInteraction } from "./FullSixEightMeasureInteraction";
import { WaltzOrRollInteraction } from "./WaltzOrRollInteraction";
import { RollingThroughMinorKeyInteraction } from "./RollingThroughMinorKeyInteraction";
import { BuildingALongerRollInteraction } from "./BuildingALongerRollInteraction";
import { YouCanRollInSixNowInteraction } from "./YouCanRollInSixNowInteraction";

export type { LessonInteractionProps };

/** Registry mapping each step id to its bespoke interaction component. */
export const LESSON_INTERACTIONS: Record<
  string,
  ComponentType<LessonInteractionProps>
> = {
  // Onboarding
  "welcome-to-pianoos": WelcomeInteraction,
  "pattern-machine": PatternMachineInteraction,
  "your-first-chord": FirstChordInteraction,
  "chords-create-songs": ChordsCreateSongsInteraction,
  "play-your-first-song": FirstSongInteraction,
  // Module 1: Piano Foundations
  "keyboard-patterns-pairs": BlackKeyPairsInteraction,
  "keyboard-patterns-triplets": BlackKeyTripletsInteraction,
  "finding-notes": FindingNotesInteraction,
  octaves: OctavePairInteraction,
  intervals: FifthPairInteraction,
  "major-scale": MajorScaleInteraction,
  "building-major-chord": BuildGMajorInteraction,
  "major-vs-minor-major": BuildAMajorInteraction,
  "major-vs-minor-minor": BuildAMinorInteraction,
  "practice-d-major": PracticeDMajorInteraction,
  "practice-e-minor": PracticeEMinorInteraction,
  "practice-c-minor": PracticeCMinorInteraction,
  // Module 2: Playing Real Music
  "smooth-change-cmajor": SmoothChangeCMajorInteraction,
  "smooth-change-aminor": SmoothChangeAMinorInteraction,
  "rhythm-tap": RhythmTapInteraction,
  "recognizing-pattern": RecognizingPatternInteraction,
  "two-hands": TwoHandsInteraction,
  dynamics: DynamicsInteraction,
  "first-complete-song": FirstCompleteSongInteraction,
  "landmark-recall": LandmarkRecallInteraction,
  "module-review": ModuleReviewInteraction,
  // Module 3: Expressing Yourself
  "chord-inversions": ChordInversionsInteraction,
  "adding-a-fill": AddingAFillInteraction,
  "create-your-intro": CreateYourIntroInteraction,
  "choose-your-rhythm": ChooseYourRhythmInteraction,
  "major-or-minor-ear": MajorOrMinorEarInteraction,
  "play-by-ear": PlayByEarInteraction,
  "arrange-it-your-way": ArrangeItYourWayInteraction,
  "your-musical-voice": YourMusicalVoiceInteraction,
  // Module 4: Beyond Major and Minor
  "seventh-chord-build": BuildG7Interaction,
  "seventh-chord-resolve": ResolveToCMajorInteraction,
  "suspended-chord-build": BuildCSus4Interaction,
  "suspended-chord-resolve": ResolveToCMajorInteraction,
  "diatonic-chords": DiatonicChordsInteraction,
  "two-five-one": TwoFiveOneInteraction,
  "seventh-inversions": SeventhInversionsInteraction,
  "vi-chord": ViChordInteraction,
  "richer-arrangement": RicherArrangementInteraction,
  "new-harmonic-vocabulary": NewHarmonicVocabularyInteraction,
  // Module 5: Accompanying a Song
  "broken-chords": BrokenChordsInteraction,
  "alternating-bass": AlternatingBassInteraction,
  "verse-and-chorus": VerseAndChorusInteraction,
  "harmonizing-melody": HarmonizingMelodyInteraction,
  "oom-pah-pattern": OomPahPatternInteraction,
  "filling-the-space": FillingTheSpaceInteraction,
  "full-arrangement": FullArrangementInteraction,
  "accompany-anyone": AccompanyAnyoneInteraction,
  // Module 6: Improvising Your Own Ideas
  "call-and-response": CallAndResponseInteraction,
  "safety-net-scale": SafetyNetScaleInteraction,
  "question-and-answer": QuestionAndAnswerInteraction,
  "rhythmic-variation": RhythmicVariationInteraction,
  "adding-an-ornament": AddingAnOrnamentInteraction,
  "improvising-over-progression": ImprovisingOverProgressionInteraction,
  "two-ideas-back-to-back": TwoIdeasBackToBackInteraction,
  "you-are-already-improvising": YouAreAlreadyImprovisingInteraction,
  // Module 7: Writing Your Own Song
  "choosing-your-chords": ChoosingYourChordsInteraction,
  "your-verse": YourVerseInteraction,
  "your-chorus": YourChorusInteraction,
  "adding-a-melody": AddingAMelodyInteraction,
  "a-simple-ending": ASimpleEndingInteraction,
  "verse-into-chorus": VerseIntoChorusInteraction,
  "naming-your-sound": NamingYourSoundInteraction,
  "you-wrote-a-song": YouWroteASongInteraction,
  // Module 8: Borrowed Chords
  "chord-from-next-door": ChordFromNextDoorInteraction,
  "hearing-the-difference": HearingTheDifferenceInteraction,
  "chord-from-further-away": ChordFromFurtherAwayInteraction,
  "building-borrowed-chord": BuildingBorrowedChordInteraction,
  "borrowing-in-progression": BorrowingInProgressionInteraction,
  "reharmonizing-your-ending": ReharmonizingYourEndingInteraction,
  "when-to-borrow": WhenToBorrowInteraction,
  "hear-outside-key-now": HearOutsideKeyNowInteraction,
  // Module 9: A New Color: Playing in Mixolydian
  "one-note-changes-everything": OneNoteChangesEverythingInteraction,
  "building-mixolydian-scale": BuildingMixolydianScaleInteraction,
  "mixolydian-vamp": MixolydianVampInteraction,
  "new-safety-net": NewSafetyNetInteraction,
  "same-chords-different-mood": SameChordsDifferentMoodInteraction,
  "grooving-in-mixolydian": GroovingInMixolydianInteraction,
  "ending-on-the-root": EndingOnTheRootInteraction,
  "hear-in-more-than-one-color": HearInMoreThanOneColorInteraction,
  // Module 10: Putting It All Together
  "third-section-bridge": ThirdSectionBridgeInteraction,
  "bridge-into-chorus": BridgeIntoChorusInteraction,
  "color-for-bridge": ColorForBridgeInteraction,
  "your-solo-section": YourSoloSectionInteraction,
  "verse-into-bridge": VerseIntoBridgeInteraction,
  "landing-somewhere-unexpected": LandingSomewhereUnexpectedInteraction,
  "performing-with-intention": PerformingWithIntentionInteraction,
  "complete-performance": CompletePerformanceInteraction,
  // Module 11: Training Your Ear
  "which-interval-is-it": WhichIntervalIsItInteraction,
  "wider-intervals": WiderIntervalsInteraction,
  "triad-or-suspended": TriadOrSuspendedInteraction,
  "borrowed-or-diatonic": BorrowedOrDiatonicInteraction,
  "major-or-mixolydian": MajorOrMixolydianInteraction,
  "steady-or-syncopated": SteadyOrSyncopatedInteraction,
  "your-own-chord-by-ear": YourOwnChordByEarInteraction,
  "you-can-hear-it-now": YouCanHearItNowInteraction,
  // Module 12: Playing In Any Key
  "same-shape-new-starting-point": SameShapeNewStartingPointInteraction,
  "building-in-g-major": BuildingInGMajorInteraction,
  "progression-moved": ProgressionMovedInteraction,
  "which-key-fits-your-voice": WhichKeyFitsYourVoiceInteraction,
  "same-pattern-new-key": SamePatternNewKeyInteraction,
  "borrowed-chord-transposed": BorrowedChordTransposedInteraction,
  "song-in-new-key": SongInNewKeyInteraction,
  "play-anywhere-now": PlayAnywhereNowInteraction,
  // Module 13: Playing in a Minor Key
  "same-four-chords-new-home": SameFourChordsNewHomeInteraction,
  "minor-home-progression": MinorHomeProgressionInteraction,
  "minor-iv-chord": MinorIvChordInteraction,
  "building-natural-v": BuildingNaturalVInteraction,
  "stronger-pull": StrongerPullInteraction,
  "solo-in-minor-key": SoloInMinorKeyInteraction,
  "choosing-your-home": ChoosingYourHomeInteraction,
  "two-homes-now": TwoHomesNowInteraction,
  // Module 14: Writing a Minor Key Song
  "choosing-minor-chords": ChoosingMinorChordsInteraction,
  "minor-verse": MinorVerseInteraction,
  "minor-chorus": MinorChorusInteraction,
  "melody-in-minor": MelodyInMinorInteraction,
  "minor-ending": MinorEndingInteraction,
  "verse-into-minor-chorus": VerseIntoMinorChorusInteraction,
  "naming-minor-sound": NamingMinorSoundInteraction,
  "wrote-second-song": WroteSecondSongInteraction,
  // Module 15: Reading a Chord Chart
  "what-a-chart-looks-like": WhatAChartLooksLikeInteraction,
  "repeated-chords": RepeatedChordsInteraction,
  "reading-sevenths-suspensions": ReadingSeventhsSuspensionsInteraction,
  "sight-reading-new-chart": SightReadingNewChartInteraction,
  "chart-in-new-key": ChartInNewKeyInteraction,
  "reading-own-song-chart": ReadingOwnSongChartInteraction,
  "minor-chart": MinorChartInteraction,
  "read-anything-now": ReadAnythingNowInteraction,
  // Module 16: Spreading Your Sound
  "chord-bunched-together": ChordBunchedTogetherInteraction,
  "building-spread-voicing": BuildingSpreadVoicingInteraction,
  "spreading-minor-chord": SpreadingMinorChordInteraction,
  "ending-on-spread-chord": EndingOnSpreadChordInteraction,
  "spreading-own-chorus": SpreadingOwnChorusInteraction,
  "spread-voicing-by-ear": SpreadVoicingByEarInteraction,
  "playing-spread-chord": PlayingSpreadChordInteraction,
  "fill-the-room-now": FillTheRoomNowInteraction,
  // Module 17: Keeping Steady Time
  "steadier-beat": SteadierBeatInteraction,
  "faster-beat": FasterBeatInteraction,
  "counting-yourself-in": CountingYourselfInInteraction,
  "steady-or-rushed": SteadyOrRushedInteraction,
  "practicing-slow": PracticingSlowInteraction,
  "your-tempo-your-choice": YourTempoYourChoiceInteraction,
  "keeping-time-own-song": KeepingTimeOwnSongInteraction,
  "can-keep-time-now": CanKeepTimeNowInteraction,
  // Module 18: Introduction to the Blues
  "blues-three-chords": BluesThreeChordsInteraction,
  "building-dominant-seventh": BuildingDominantSeventhInteraction,
  "first-four-bars": FirstFourBarsInteraction,
  "the-turnaround": TheTurnaroundInteraction,
  "blues-shuffle": BluesShuffleInteraction,
  "soloing-over-blues": SoloingOverBluesInteraction,
  "the-full-form": TheFullFormInteraction,
  "play-the-blues-now": PlayTheBluesNowInteraction,
  // Module 19: Waltz Time: Playing in 3
  "counting-to-three": CountingToThreeInteraction,
  "waltz-bass-pattern": WaltzBassPatternInteraction,
  "own-song-waltz-time": OwnSongWaltzTimeInteraction,
  "full-waltz-measure": FullWaltzMeasureInteraction,
  "three-or-four": ThreeOrFourInteraction,
  "waltzing-minor-key": WaltzingMinorKeyInteraction,
  "longer-waltz-pattern": LongerWaltzPatternInteraction,
  "play-in-three-now": PlayInThreeNowInteraction,
  // Module 20: The Complete Chart Reader
  "reading-the-blues": ReadingTheBluesInteraction,
  "reading-spread-voicings": ReadingSpreadVoicingsInteraction,
  "reading-two-five-one": ReadingTwoFiveOneInteraction,
  "reading-borrowed-turn": ReadingBorrowedTurnInteraction,
  "reading-mixolydian-vamp": ReadingMixolydianVampInteraction,
  "reading-second-song": ReadingSecondSongInteraction,
  "reading-minor-cadence": ReadingMinorCadenceInteraction,
  "read-anything-still": ReadAnythingStillInteraction,
  // Module 21: The Circle of Fifths
  "one-step-away": OneStepAwayInteraction,
  "first-few-steps": FirstFewStepsInteraction,
  "two-steps-away": TwoStepsAwayInteraction,
  "getting-further-away": GettingFurtherAwayInteraction,
  "borrowed-on-circle": BorrowedOnCircleInteraction,
  "finding-your-way-home": FindingYourWayHomeInteraction,
  "charting-the-circle": ChartingTheCircleInteraction,
  "see-the-map-now": SeeTheMapNowInteraction,
  // Module 22: The Circle's Minor Side
  "major-minor-twins": MajorMinorTwinsInteraction,
  "g-major-minor-twin": GMajorMinorTwinInteraction,
  "d-major-minor-twin": DMajorMinorTwinInteraction,
  "building-b-minor": BuildingBMinorInteraction,
  "walking-inner-ring": WalkingInnerRingInteraction,
  "major-home-or-minor-home": MajorHomeOrMinorHomeInteraction,
  "reading-inner-ring": ReadingInnerRingInteraction,
  "know-whole-circle-now": KnowWholeCircleNowInteraction,
  // Module 23: The Missing Seventh Chord
  "building-b-diminished": BuildingBDiminishedInteraction,
  "major-minor-diminished": MajorMinorDiminishedInteraction,
  "hiding-inside-g7": HidingInsideG7Interaction,
  "leading-tone-cadence": LeadingToneCadenceInteraction,
  "diminished-or-not": DiminishedOrNotInteraction,
  "vii-for-five": ViiForFiveInteraction,
  "reading-a-diminished-chord": ReadingADiminishedChordInteraction,
  "you-know-all-seven-chords": YouKnowAllSevenChordsInteraction,
  // Module 24: The Last Missing Chord
  "building-e-minor-as-iii": BuildingEMinorAsThreeInteraction,
  "two-understudies-for-home": TwoUnderstudiesForHomeInteraction,
  "iii-into-iv": IiiIntoFourInteraction,
  "iii-into-vi": IiiIntoSixInteraction,
  "home-softened-or-not": HomeSoftenedOrNotInteraction,
  "reading-the-whole-family": ReadingTheWholeFamilyInteraction,
  "same-chord-different-job": SameChordDifferentJobInteraction,
  "know-the-whole-family-now": KnowTheWholeFamilyNowInteraction,
  // Module 25: Writing Your Third Song
  "choosing-your-third-chords": ChoosingYourThirdChordsInteraction,
  "your-third-verse": YourThirdVerseInteraction,
  "your-third-chorus": YourThirdChorusInteraction,
  "adding-a-third-melody": AddingAThirdMelodyInteraction,
  "a-diminished-ending": ADiminishedEndingInteraction,
  "third-verse-into-chorus": ThirdVerseIntoChorusInteraction,
  "naming-your-third-sound": NamingYourThirdSoundInteraction,
  "you-wrote-a-third-song": YouWroteAThirdSongInteraction,
  // Module 26: Changing Key Mid-Song
  "one-key-away": OneKeyAwayInteraction,
  "where-the-two-keys-meet": WhereTheTwoKeysMeetInteraction,
  "same-key-or-new-key": SameKeyOrNewKeyInteraction,
  "how-far-is-too-far": HowFarIsTooFarInteraction,
  "comparing-key-change-endings": ComparingKeyChangeEndingsInteraction,
  "reading-a-key-change": ReadingAKeyChangeInteraction,
  "melody-across-the-change": MelodyAcrossTheChangeInteraction,
  "you-can-change-keys-now": YouCanChangeKeysNowInteraction,
  // Module 27: 6/8 -- A Rolling Groove
  "six-that-feels-like-two": SixThatFeelsLikeTwoInteraction,
  "a-rolling-bass-pattern": ARollingBassPatternInteraction,
  "own-song-rolled-in-six": OwnSongRolledInSixInteraction,
  "full-six-eight-measure": FullSixEightMeasureInteraction,
  "waltz-or-roll": WaltzOrRollInteraction,
  "rolling-through-minor-key": RollingThroughMinorKeyInteraction,
  "building-a-longer-roll": BuildingALongerRollInteraction,
  "you-can-roll-in-six-now": YouCanRollInSixNowInteraction,
  // Module 28: The Secondary Dominant
  "building-v-of-v": BuildingVOfVInteraction,
  "two-roads-to-g": TwoRoadsToGInteraction,
  "secondary-dominant-cadence": SecondaryDominantCadenceInteraction,
  "sharper-than-two-five-one": SharperThanTwoFiveOneInteraction,
  "hearing-the-secondary-dominant": HearingTheSecondaryDominantInteraction,
  "reading-a-secondary-dominant": ReadingASecondaryDominantInteraction,
  "a-sharper-ending-for-your-song": ASharperEndingForYourSongInteraction,
  "you-can-sharpen-any-cadence-now": YouCanSharpenAnyCadenceNowInteraction,
  // Module 29: Your Fourth Song
  "choosing-your-fourth-chords": ChoosingYourFourthChordsInteraction,
  "your-fourth-verse": YourFourthVerseInteraction,
  "your-fourth-chorus": YourFourthChorusInteraction,
  "a-melody-rolled-in-six": AMelodyRolledInSixInteraction,
  "a-fourth-sharpened-ending": AFourthSharpenedEndingInteraction,
  "fourth-verse-into-chorus": FourthVerseIntoChorusInteraction,
  "naming-your-fourth-sound": NamingYourFourthSoundInteraction,
  "you-wrote-a-fourth-song": YouWroteAFourthSongInteraction,
};
