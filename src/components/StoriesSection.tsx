import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { FadeInParagraph } from "./FadeInPagaragraph";

export interface Story {
  title: string;
  year: string;
  genre?: string;
  description: string;
  link?: string;
  paragraphs: string[];
}

export interface Poem {
  title: string;
  year: string;
  genre: string;
  shaped?: boolean;
  lines: string[];
}

interface StoriesSectionProps {
  heading?: string;
  subheading?: string;
  stories?: Story[];
  poems?: Poem[];
}

const FadeInPoemLine: React.FC<{
  line: string;
  delayMs: number;
  isShaped?: boolean;
}> = ({ line, delayMs, isShaped }) => {
  const [replayKey, setReplayKey] = useState(0);

  if (isShaped) {
    return (
      <span
        key={replayKey}
        onClick={() => setReplayKey((k) => k + 1)}
        className="fade-in-text block cursor-pointer"
        style={{
          animationDelay: replayKey === 0 ? `${delayMs}ms` : "0ms",
          WebkitAnimationDelay: replayKey === 0 ? `${delayMs}ms` : "0ms",
        }}
        title="Click to replay fade-in"
      >
        {line || " "}
      </span>
    );
  }

  return (
    <p
      key={replayKey}
      onClick={() => setReplayKey((k) => k + 1)}
      className="fade-in-text cursor-pointer"
      style={{
        animationDelay: replayKey === 0 ? `${delayMs}ms` : "0ms",
        WebkitAnimationDelay: replayKey === 0 ? `${delayMs}ms` : "0ms",
      }}
      title="Click to replay fade-in"
    >
      {line}
    </p>
  );
};

const STORIES: Story[] = [
  {
    title: "Apathy",
    year: "2026",
    genre: "Short Allegorical Fiction",
    description: "A dialogue on the edge of the Abyss.",
    link: "#apathy",
    paragraphs: [
      '"I wasn\'t going to die. I was merely on the brink of becoming... <em>unalive</em>," says Apathy.',
      '"How is that different from dying?" asks Apprehension.',
      '"Well, I always thought you were supposed to be Afraid of death. It just didn\'t feel quite right to call it that."',
      '"Please don\'t say that!" says Apprehension. "What made you this way?"',
      "\"When you Love the world so much, and it casts you aside. You can't help but keep Loving, it's the only thing you know how to do. You know, a while back, I used to go by a different name, but nobody calls me that anymore.\"",
      '"What was your name in the past?"',
      '"I think it was Hope. But I forgot why they called me that. It was such a long time ago." Apathy pauses.',
      '"I remember meeting a Hope! You must have changed quite a bit; I barely recognised you. But why do you say you Loved the world? Why do you call it Love? I\'ve never met Love."',
      "\"Love and I used to be quite close actually, back when I was still called Hope. We got along well. I think it's because I was similar to Love back then, only, instead of loving something real, I loved something that didn't exist yet.\"",
      '"So you do remember! You are remembering who you were! Why have I never met the others!" exclaims Apprehension.',
      'Apathy laughs. "I\'m afraid you only arrived after Love and Courage had already gone."',
      '"Courage! I remember I met them briefly. Where did they go! Why can\'t we see them?"',
      '"Courage and Love were best friends. One never saw them apart... Well, you did. Courage followed Love to the underworld soon after they separated. It\'s typical. Courage was a fool in that sense."',
      'Apprehension looks down. "So it\'s really just us now?"',
      'Apathy laughs. "Sure is. But don\'t worry, Apprehension! I am just like Courage!"',
      "Apprehension looks sceptical.",
      '"Look! Courage used to do things like this!" Apathy trots over to the edge of the Abyss, running along the precipice with arms outstretched.',
      '"Get back here this instant! Courage would not risk his life like the fool you are!"',
      "\"That's the thing!\" giggles Apathy. \"I'm more foolish than Foolishness. I'm more courageous than Courage! We don't need them any-more. None of this matters anyway!\"",
      '"You are nothing like them!" spits Apprehension. "I might have never known Love, but I knew Courage first-hand. Courage told me that no matter what path you take, you always need a reason to take the next step." Apprehension huffs. "You don\'t have a reason to be, do you?"',
      'Apathy shrugs. "Guess not," Apathy says with a blank expression.',
      '"Then why do you exist!"',
      'Apathy shrugs again. "Melancholy asked the same question before he left."',
      '"This is all wrong! None of this makes sense. I can\'t be here with you. You are crazy."',
      '"Then off you go to the others," says Apathy blankly. "No point in you sticking around for no reason."',
      '"Off where! Where did they go?" asks Apprehension. "I will go to them, to set this all right."',
      'Apathy walks towards the edge of the Abyss. "I\'m afraid you will have to be more foolish than me if you\'d like to meet them." Both Apathy and Apprehension stare into the abyss. "You know where you have to go, right?"',
      "Apprehension stares into the abyss.",
      '"Perhaps now you can see why I am the only one left."',
      'Apprehension nods. "Yes, Apathy. I see now. I should not have said what I did; you are right." Apprehension shakes nervously. "But I don\'t know if I can do it, Apathy. I know Courage followed Love down there, but I am nothing like Courage. I am the opposite of Courage!"',
      '"You don\'t have to be like Courage," says Apathy. "You just have to be a bit more like me."',
      "Apprehension suddenly has a blank expression, and in that moment, it's almost difficult to tell the two of them apart.",
      '"You are right, Apathy. I will see you later." Apprehension pauses. "Or maybe not."',
      'Apathy laughs at the thought. "Something tells me you won\'t have to wait long!"',
    ],
  },
  {
    title: "Fragment",
    year: "2026",
    genre: "Short Speculative Fiction",
    description:
      "A sudden fall gives way to an uncanny choice at the edge of an uncharted wilderness.",
    link: "#fragment",
    paragraphs: [
      '"We\'re going to get hypothermia at this rate!" yells Sherry over the wind. Her hair is whipping around like crazy.',
      '"I know, Sherry!" The rain has turned the pathway into a muddy river, and we\'ve both given up on keeping our socks dry. "Just stay focused! There might be some sort of shelter up ahead!"',
      "Sherry nods and trudges forward. My gaze remains fixed on the path in front of me, counting each muddy footprint I pass by. In that moment, a vision of a long-lost lover surfaces. At the time, he was reading aloud to me on a warm summer's day. I could never contain myself when he put on those hilarious accents for all the characters. I breathe out, and a tightness forms in my chest. It's almost like this feeling of frustration and vulnerability incited the repressed memory.",
      '"It\'s just up this creek here!" says Sherry.',
      "I scold myself for letting my mind wander. My actions feel a little distant; I think the cold's getting under my skin.",
      "Sherry chimneys up between two boulders and effortlessly scales a set of vertically stacked, jagged rocks. <em>Curse you, Sherry</em>, I think. <em>You nimble thing.</em> I sigh, standing between two obelisks. \"Just focus now,\" I tell myself, placing my feet into an indentation. My hands press against both edges; they're so cold, I can barely feel a thing. I want to call out to Sherry for help; however, I doubt she'd hear me. Instead, I continue inching my way up. Near the top, about six meters up, her head pops out over the edge, and she offers me a hand.",
      "\"Thank goodness,\" I say. I put tension in my legs and reach out to grab her hand, though as I do so, something gives way underfoot, and our hands fail to meet. Even as I'm falling, I feel relieved in a detached sort of way: thank God I didn't pull Sherry over, and it's the last thing I can think before—",
      "My body jerks upright, a sharp gasp catching the back of my throat. And though I lie atop a lush field, my head is spinning. I can't see Sherry anywhere, nor do I recognise a thing. My only clue is two figures standing at the precipice of a small hill up ahead. I guess the rain must have stopped since my clothes are dry. I tentatively draw nearer.",
      "The one to the right holds a book bound by leather, clutched against her chest. A thin, black veil covers her eyes; a stone path snakes into the distance behind her. Tufts of ashen mist curl around her ankles. The other, to the left, holds a scroll, which appears blank. Her hair is tied up in a loose bun, and something about the way she sways back and forth feels familiar. Behind her are plains and mountains, and it's difficult to tell whether the clouds in the distance foreshadow a storm.",
      '"Who are you two? And where did you take my friend?"',
      '"We are representations of a choice you have to make," says the one with the book.',
      '"That is right," says the scroll-bearer. "We are conjurations of your own doing. But you can only choose one of us."',
      '"What is a conjuration?" I ask.',
      '"I have no idea!" says the scroll-bearer. "I was just told to say that." The other offers no comment.',
      "\"And I'm meant to choose between you? Why? How can I choose when I don't even know who you are?\"",
      '"Because we cannot exist within the same realm. It is forbidden," says the one with the book.',
      '"Oh!" says the one on the left. "No wonder there is this strange dividing thingy between us." She laughs, while the other has just a hint of a smile. At that point, a moth comes along and perches on her shoulder briefly, before flitting through what looks to be a semi-opaque barrier, shimmering in the air. The scroll-bearer has a wide-eyed expression, her gaze tracking the creature until it\'s caught by a gust of wind, disappearing from sight.',
      'I shake my head, scrunching my eyes shut. I guess I need to make a decision. "Alrighty then, I choose..." I say, raising my arm. "You!" I point to the one with the scroll.',
      '"Ah, yes! Very well," she says and fumbles around in her cloak for some time, eventually retrieving a pen.',
      '"Run along then, child," she says, gesturing towards the open plains.',
      '"You want me to go in there, into the wilderness, like a mad person? What if I don\'t want to?"',
      '"The only form of madness is staying right here!" she says. "But if that is what you choose, I cannot tell you otherwise."',
      'It is only now that I realise her hands are not weathered by time, but soft as my own, yet she calls me a child. "So much for a guide," I murmur.',
      'She giggles. "Oh, I am not guiding you anywhere!"',
      '"If you don\'t have answers, then why are you here? What is your purpose if not to put me on the path of righteousness?"',
      '"I\'m not quite sure," she says. "Oh, that\'s it! I think I may have just forgotten."',
      'I sigh. "Fine! Off we go into the wilderness like a... jolly pair of moonlings!" I trudge forwards. "No water, no map!"',
      'She giggles. "Now you\'re starting to get it!"',
      '"Should\'ve followed the other one," I mutter.',
      '"You always can!" she says. "She hasn\'t gone far. Though..." She giggles, "I do find she\'s a bit of a wet rag, truly, but I\'d imagine she\'d have more answers!"',
      '"No, it\'s fine!" I say. "I chose you after all." I soften a little, staring at the glowing sun, casting shadows behind the trees, suspended in endless twilight. "Why does the sun never rise or set?"',
      '"Oh, it\'s rising! Just very slowly. We are quite young after all."',
      '"Oh, so you do know something! I was testing you. I knew you were acting all elusive on purpose, spouting these equivocations to get under my skin."',
      'She laughs. "I only know what you have already figured out for yourself, including this very statement!"',
      '"Oh, let\'s just be off then!"',
      "She nods, jotting down something in the scroll, and begins following me across the open plains.",
      '"Are you going to write down everything I do in that stupid scroll of yours?"',
      '"Only the important things!" she clarifies.',
      '"So be it," I say. I then turn back and link her arm in mine. "But there\'s no chance you\'re hobbling along behind me, like some ankle-biter!"',
      "She giggles. \"As you wish! Though I still can't tell you the way, even if I'm walking next to you, so what's the point?\"",
      '"The point is if we run into a snake, that we both bloody well get bitten!"',
      'She laughs. "You sure are a bundle of fun! Has anyone ever told you that?"',
      '"And you\'re a good-for-nothing, pretentious little—"',
      '"I suppose you were always a fan of self-deprecating speech."',
      '"Shut up!" I say, then sigh. "Besides, I feel this is going to be one hell of a journey. We might as well get along."',
    ],
  },
  {
    title: "The Service",
    year: "2026",
    genre: "Short Sci-Fi Fiction",
    description:
      "A dystopian transaction where the end of a life comes with a seamless, synthetic replacement.",
    link: "#the-service",
    paragraphs: [
      "Albeit freezing outside, my hands are tucked nice and snug in my hoodie pocket. I never buy myself anything. On the one hand I'm grateful, but on second thought I ought to have left it at home for the others. The alleyway I turn into is an ashe-stricken void of scorched dreams, though something about the way the white plooms curl around my feet feels right.",
      '"It\'s basically hell if you think about it," I murmur, stopping at a doorway resembling a classic, silver gate. I push it open, entering a dimly-lit enclosure. After my eyes adjust to the covernous interior, I find an attendant standing behind a wooden bar table. "Good day sir," it says.',
      '"You can imagine what kind of fucking day I\'ve had."',
      '"Understandable sir. I do hope we can ease your pain." The attendant has an archaic suite and tie on, and the shelves behind are stacked with relics of a different time.',
      '"So how much are we looking here?"',
      '"Straight down to business then," it says. "It\'s two million for the basic service, and it goes up from there depending on whether you want to have the optional add-ons."',
      '"Christ," I say under my breathe, partly out of habit. "Why so much?"',
      '"The fee covers for legal costs which may come into play, and the work does not end after the creation of the clone. We also have detection and correction services should the illusion be broken."',
      '"That\'s an arm and a leg for something literally designed to self destruct. I thought these things were the real deal, what do you mean by illusion and what the hell does legality have anything to do with this?"',
      '"I\'d be happy to elaborate, sir," it says.',
      "<em>Of course you're happy, you're a fucking robot programmed to be happy</em>.",
      '"Our line do work, although fully ethical, operates in a moral grey area. Our clones are, of course, designed to be some of the highest fidelity in the industry. This means that everything from muscle tissue to bone structure and nervous system is lab grown according to your imprint. The only non-organic entity, is, of course the brain. Though it still interacts with body using nerve impulses."',
      '"Ok, I get it. It\'s sophisticated. And what about the legal side."',
      '"That is the other component. Although very rare, it sometimes occurs that family members see through the illusion. By some accident, the artificiality is exposed. This is why our clones are designed to exit in a more destructive means nowadays to prevent the possibility of post-mortem analysis. Although we also maintain a level of randomness to the incidents so people don\'t catch on."',
      '"Christ," I mutter again.',
      'The android takes a pen and places it on the table. "Family cover is also provided by the consortium through third parties, and the cost partly incentivises this aspect as well."',
      '"Ok, I understand." I figure its my last purchase anyway, and I am very relieved that the little one will be in good hands. Lindsey will be just fine to cover for the child with her salary.',
      '"And how soon can we do this?" I ask.',
      '"As soon as we receive payment. Our clones take less than twelve hours to manufacture. They won\'t even notice you are gone."',
      "<em>To hell they won't. I was a liability anyway.</em>",
      '"If you can just sign here sir, " the robot takes out a pen and paper, sliding it across the table.',
      'I grab the pen tentatively. "What the hell is this?"',
      '"We like to do things old fashioned here to honour the fallen. It\'s a pen, and it works just like a stylus."',
      "I knew it was a pen. I've just never seen one in real life before. After scanning the document, I scribble my signature at the bottom. The texture is somewhat strange: far more tactile than what I'm used to.",
      "I then access my digital space and approve the transaction request. I'd imagine back in the day you'd never have to pay for this shit. Suicides are unheard of these days among the middle class, but many have caught wind of these types of services.",
      "\"Please follow me, sir.\" The attendant leads me through a cool passage with subtle white lights near the ground. He has a dated coat-tail and leather shoes on. I suspect he's an android.I can't see a human doing this sort of work without resorting to an out themselves.",
      "We enter a bright white room where the temperature drops own further. There is a single chair in the center and a console on the side.",
      '"Any extended reality requests? A flower bed or sea-scape? Or a song, perhaps?" His hand hovers tentatively over the console.',
      'I raise my eyebrow, intrigued. "You got any Jack Sectabound?"',
      '"Ahh, a classic air-piano enthusiast I see."',
      "I chuckle at its attempt at validation. The air fills with the gentle waves, and I immediately manage to relax a bit.",
      "I go and hop on the chair. The leather is pure white, but somehow classy.",
      '"You know what?" I say. "You\'re not half bad for an android."',
      '"How did you know, sir?"',
      '"Lucky guess."',
      'The android nods, intrigued. "You have good intuition." He clasps his hands together. "Whenever you\'re ready, sir. Take all the time you need."',
      'I take a deep breathe. "You think I\'m going to see some crazy winged beings and shit?"',
      'He chuckles. "Perhaps. It depends what\'s in your sub-conscience, sir."',
      "I nod, taking a moment to feel the leather in my hands; the subtle vibrations of the music on my fingertips.",
      "This was one hell of a ride, but it's about time I wake up somewhere other than hell.",
      "\"I'm ready.\" My hands tremble slightly: a nervous system respones. Other than that, I'm not at all afraid.",
      "He dims the lights, and I close my eyes, remembering the time she stared at me like I was the entire world. Her eyes were swirling voids of grey, but not like the kind of grey you find when you look up at the sky. It's a light, enigmatic kind of grey, taking you in like it's the only time you feel at peace.",
      "With a bright flash and an intense warmth, I can't help but smile for the first time in years, but also for the last time in eternity.",
    ],
  },
];

const POEMS: Poem[] = [
  {
    title: "To This Day",
    year: "2026",
    genre: "Concrete & Visual",
    shaped: true,
    lines: [
      "to this day ",
      "You're the reason i care to look ",
      "left                  and                   right ",
      "before i cross the street ",
      "",
      "whenever               ",
      "     i wanted",
      "          to fall                                       to my veins",
      "               from this world                      the pulse",
      "                     You'd catch me             and return ",
      "                         right before i struck the ground",
      "",
      "You were a goddess",
      "of passion and fire ",
      "that cared neither for heaven ",
      "                       nor",
      "                       hell",
      "but the fact that You were the reason",
      "i would smile ",
      "on the days i felt ",
      "i would shatter ",
      "with any touch",
      "other than Your fingertips ",
      "brushing     a   c   r   o   s   s     my cheek ",
      "",
      "                              yet the day",
      "                              You chose to go",
      "                              my heart ",
      "                             ",
      "                         b",
      "                               u",
      "                     r",
      "                               s",
      "                        t",
      "",
      "         with the colours of everything you ever told me ",
      "                                   which made me believe i was ok ",
      "",
      "give me a reason i am worthy of love",
    ],
  },
  {
    title: "Alone",
    year: "2026",
    genre: "Elegy & Solitude",
    lines: [
      "Black cobble stone",
      "Wandering alone",
      "Clouds paint the sky",
      "The land is ash and bone",
      "",
      "Is it the sun or the moon",
      "Suspended in endless twilight",
      "At what point does the warmth of day",
      "Make way for the coolness of night",
      "",
      "Silence like a heavy veil",
      "Voices of spirits turned mute",
      "Yet the ravens still call my name:",
      "Angels with wings of soot",
      "",
      "It's been some time",
      "Since I said goodbye",
      "I neither know how to smile",
      "Nor remember how to cry",
      "",
      "No troubles, no trials",
      "Not an end in sight",
      "Just the next hollow step",
      "Into the ever-fading light",
    ],
  },
  {
    title: "I Wish It Was Me",
    year: "2026",
    genre: "Elegy & Solitude",
    lines: [
      "i told you i'd be there",
      "till the very end",
      "did i not",
      "",
      "who would have guessed",
      "that you'd appear to me",
      "on a day so grim",
      "a husk... a shell of who you once were",
      "with the flame within burning dim",
      "",
      "i wish it was me",
      "with the drum in my chest slowing",
      "the spark in my eye fading",
      "the surrounding darkness growing",
      "",
      "what difference does it make to you",
      "to cross the threshold from day to night",
      "it is me who's left staring",
      "at your soul take flight",
      "",
      "If it was me",
      "Would you feel the fading of the day",
      "The endless expanse",
      "Of red and black and grey",
      "",
      "In that instant",
      "I had already known",
      "That your heart would turn to ash",
      "Your breath to stillness",
      "Your body to flesh and bone",
      "",
      "Is there a difference",
      "Between you and I",
      "You are dead throughout",
      "And I am dead within",
    ],
  },
  {
    title: "If We Meet Again",
    year: "2026",
    genre: "Love & Longing",
    lines: [
      "The girl with the hummingbird heart",
      "Became the name you would be known by",
      "Because when you took to the track",
      "It was as though you could fly",
      "",
      "It was clear to me",
      "When I first drew you in",
      "It was the night I performed a piece I composed",
      "On my baroque violin",
      "",
      "You ran up on stage",
      "With tears in your eyes",
      "And vowed to stay by my side",
      "So long as the stars lit the skies",
      "",
      "I was tentative at first",
      "To cross that line",
      "And somehow afraid",
      "To hold your hand in mine",
      "",
      "Though as time passed on",
      "So did my initial doubt",
      "And you became that",
      "Which I could no longer do without",
      "",
      "On Sundays I'd go out",
      "To watch you train beneath the evening sun",
      "Enamoured by each stride",
      "In your graceful run",
      "",
      "I composed a piece",
      "For your ears alone",
      "And our mutual admiration bloomed",
      "From the seeds which you had sewn",
      "",
      "It was not until that fateful day",
      "Where, once again with tears in your eyes, you came to me",
      "Though this time, it was to break your vow",
      "To say that you had to leave",
      "",
      "And in that moment",
      "You wished for us not to drift apart",
      "I left the words on my lips unsaid:",
      "Had you known right from the start?",
      "",
      "I thought the music I played",
      "Would grant me solace",
      "But what would the point",
      "If not to bring a smile upon your face",
      "",
      "We would write letters at first",
      "As though nothing had changed",
      "Yet the moon cannot remain full forever-",
      "And so too did our exchanges wane",
      "",
      "Perhaps, I thought",
      "It would be better to just let you be",
      "Because in the final letter you wrote",
      "You said you had given up running",
      "Because it had done nothing",
      "But remind you of me",
      "",
      "So if we meet again my dear",
      "To grant your wish when we did part",
      "I will have forgotten how to play the strings",
      "And you will no longer be known",
      "As the girl with the hummingbird heart",
    ],
  },
  {
    title: "Luminous",
    year: "2026",
    genre: "Love & Longing",
    lines: [
      "I felt there was no way to tell you",
      "On the day you jumped into a lake",
      "Of sapphire blue",
      "Wearing all your clothes",
      "That no jewel was of greater value",
      "Than the smile upon your face",
      "",
      "And I could not describe to you",
      "On the night we gathered around the fire",
      "Sitting shoulder to shoulder",
      "That the warmth in my chest",
      "Glowing crimson red",
      "Was not ascribed to the flames",
      "But your company instead",
      "",
      "I was too afraid to take the hand",
      "You brushed gently against my fingers",
      "So instead you pointed out the way the dew",
      "Collected on the pine trees",
      "Sparkling emerald green",
      "",
      "I could not say back then",
      "When you stood against the luminous sky at dusk",
      "Arms stretched out in awe",
      "That no hues were of greater splendour",
      "Than the iridescent fragments of your child-like soul",
      "",
      "And only when night falls",
      "Knowing that you rest under a sky of different constellations",
      "I wondered why I ever found the stars beautiful",
      "When they only ever glowed white",
      "And it is only now that I realise",
      "Where all the colours have gone",
    ],
  },
  {
    title: "Cartography",
    year: "2026",
    genre: "Love & Longing",
    lines: [
      "Counting the knots run through my hand",
      "Trimming the sails to the breeze",
      "Searching for patterns in the sand",
      "Following constellations across the seas",
      "",
      "Though the days do feel the same",
      "I close my eyes",
      "And still I hear",
      "The north wind call your name",
      "Yet still I fear",
      "The prospect I may not reclaim",
      "The space inside your heart held dear",
      "",
      "And though wealth and riches are nigh",
      "When each day fades to black",
      "I can't help but ask the stars:",
      "Is it too late to turn back?",
      "",
      "Without you near, I've gone astray",
      "And I've been searching since that day",
      "Across the ocean, to try and find",
      "The life with you I left behind",
    ],
  },
  {
    title: "Cavity",
    year: "2026",
    genre: "Love & Longing",
    lines: [
      "The gentleness of your words",
      "Makes flowers ascend",
      "From the cavities in my chest",
      "Which I believed would never mend",
      "",
      "The parts of me I left behind:",
      "On days I could not bear the sting",
      "Linger deep within the frost",
      "Awaiting the piercing rays of spring",
      "",
      "Though what if spring does not come",
      "And my essence remains cold",
      "The day will arrive",
      "When my heart will grow old",
      "",
      "Perhaps there is no need to wait",
      "No reason to despair",
      "But instead use that same frozen",
      "Just to show that I care",
    ],
  },
];

const WritingTab = {
  Stories: "stories",
  Poetry: "poetry",
} as const;

type WritingTab = (typeof WritingTab)[keyof typeof WritingTab];

const ShapedPoem: React.FC<{ title: string; lines: string[] }> = ({
  title,
  lines,
}) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const preRef = React.useRef<HTMLPreElement>(null);
  const [scale, setScale] = useState(1);
  const [height, setHeight] = useState<number | undefined>(undefined);

  React.useEffect(() => {
    const container = containerRef.current;
    const pre = preRef.current;
    if (!container || !pre) return;

    const update = () => {
      const availableWidth = container.clientWidth;
      const naturalWidth = pre.scrollWidth;
      const naturalHeight = pre.scrollHeight;
      if (!naturalWidth) return;

      const nextScale = Math.min(1, availableWidth / naturalWidth);
      setScale(nextScale);
      setHeight(naturalHeight * nextScale);
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(container);
    return () => observer.disconnect();
  }, [title, lines]);

  return (
    <div className="rounded-lg border border-stone-200/80 bg-[#fbf9f5] px-3 py-4 sm:p-7">
      <div
        ref={containerRef}
        className="relative w-full overflow-hidden"
        style={{ height }}
      >
        <pre
          ref={preRef}
          className="absolute top-0 left-0 min-w-max origin-top-left font-mono text-[13px] leading-[1.65] text-stone-800"
          style={{ transform: `scale(${scale})` }}
        >
          {lines.map((line, idx) => (
            <FadeInPoemLine
              key={`${title}-${idx}`}
              line={line}
              delayMs={idx * 50}
              isShaped
            />
          ))}
        </pre>
      </div>
    </div>
  );
};

export const StoriesSection: React.FC<StoriesSectionProps> = ({
  heading = "Selected Writing",
  subheading = "Short fiction, essays, and verse.",
  stories = STORIES,
  poems = POEMS,
}) => {
  const [activeTab, setActiveTab] = useState<WritingTab>(WritingTab.Stories);
  const [selectedStoryIndex, setSelectedStoryIndex] = useState<number | null>(
    null,
  );
  const [poemIndex, setPoemIndex] = useState(0);

  const storyList = stories.length > 0 ? stories : [];

  // Group poems by genre and order each group by year (newest first)
  const groupedPoems = useMemo(() => {
    const groups = new Map<string, { poem: Poem; index: number }[]>();

    poems.forEach((poem, index) => {
      const existing = groups.get(poem.genre) ?? [];
      existing.push({ poem, index });
      groups.set(poem.genre, existing);
    });

    for (const entries of groups.values()) {
      entries.sort((a, b) => Number(b.poem.year) - Number(a.poem.year));
    }

    return Array.from(groups.entries());
  }, [poems]);

  // Flat ordered sequence matching the sidebar so Next/Previous follows the index order
  const orderedIndices = useMemo(
    () => groupedPoems.flatMap(([, entries]) => entries.map((e) => e.index)),
    [groupedPoems],
  );

  const currentOrderedPos = Math.max(0, orderedIndices.indexOf(poemIndex));

  const handlePrevPoem = () => {
    const prevPos =
      currentOrderedPos === 0
        ? orderedIndices.length - 1
        : currentOrderedPos - 1;
    setPoemIndex(orderedIndices[prevPos]);
  };

  const handleNextPoem = () => {
    const nextPos =
      currentOrderedPos === orderedIndices.length - 1
        ? 0
        : currentOrderedPos + 1;
    setPoemIndex(orderedIndices[nextPos]);
  };

  const currentPoem = poems[poemIndex];
  const activeStory =
    selectedStoryIndex !== null ? storyList[selectedStoryIndex] : null;

  return (
    <section id="stories" className="py-16 sm:py-20">
      {/* Section Header + Tabs */}
      <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-serif text-2xl font-normal text-stone-900 sm:text-3xl">
            {heading}
          </h2>
          <p className="mt-1.5 text-base text-stone-600 sm:text-lg">
            {subheading}
          </p>
        </div>

        {/* Tab Switcher */}
        <div
          role="tablist"
          aria-label="Writing categories"
          className="inline-flex self-start rounded-lg border border-stone-200/90 bg-stone-100/80 p-1 sm:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === WritingTab.Stories}
            onClick={() => {
              setActiveTab(WritingTab.Stories);
              setSelectedStoryIndex(null);
            }}
            className={`cursor-pointer rounded-md px-4 py-2 text-sm font-medium transition-all ${activeTab === WritingTab.Stories
              ? "bg-white text-stone-900 shadow-xs"
              : "text-stone-600 hover:text-stone-900"
              }`}
          >
            Short Stories
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === WritingTab.Poetry}
            onClick={() => setActiveTab(WritingTab.Poetry)}
            className={`cursor-pointer rounded-md px-4 py-2 text-sm font-medium transition-all ${activeTab === WritingTab.Poetry
              ? "bg-white text-stone-900 shadow-xs"
              : "text-stone-600 hover:text-stone-900"
              }`}
          >
            Poetry
          </button>
        </div>
      </div>

      {/* Tab 1: Short Stories List OR Inline Story Reader */}
      {activeTab === WritingTab.Stories &&
        (activeStory && selectedStoryIndex !== null ? (
          <article className="rounded-xl border border-stone-200/90 bg-white/80 p-6 shadow-xs sm:p-10">
            <div className="mx-auto max-w-2xl">
              {/* Top Bar: Back to Index + Counter */}
              <div className="mb-6 flex items-center justify-between border-b border-stone-200/70 pb-4">
                <button
                  type="button"
                  onClick={() => setSelectedStoryIndex(null)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-stone-600 transition-colors hover:text-stone-950"
                >
                  <ArrowLeft className="h-4 w-4" /> Back to Short Stories
                </button>
                <span className="text-sm text-stone-400">
                  {selectedStoryIndex + 1} / {storyList.length}
                </span>
              </div>

              {/* Story Title & Metadata */}
              <header className="mb-8">
                <span className="block text-xs font-bold tracking-wider text-amber-700 uppercase">
                  {activeStory.genre ?? "Short Story"} &middot;{" "}
                  {activeStory.year}
                </span>
                <h3 className="mt-1.5 font-serif text-2xl font-normal text-stone-900 sm:text-3xl">
                  {activeStory.title}
                </h3>
              </header>

              {/* Story Paragraphs */}
              <div className="space-y-5 font-serif text-lg leading-[1.85] text-stone-800">
                {activeStory.paragraphs.map((paragraph, idx) => {
                  if (
                    paragraph.trim() === "***" ||
                    paragraph.trim() === "* * *"
                  ) {
                    return (
                      <div
                        key={`${activeStory.title}-${idx}`}
                        aria-hidden="true"
                        className="fade-in-text py-3 text-center text-sm tracking-[0.5em] text-stone-400"
                        style={{ animationDelay: `${idx * 120}ms` }}
                      >
                        {"\u2022 \u2022 \u2022"}
                      </div>
                    );
                  }

                  return (
                    <FadeInParagraph
                      key={`${activeStory.title}-${idx}`}
                      text={paragraph}
                      delayMs={idx * 120}
                      className={
                        idx === 0
                          ? "first-letter:float-left first-letter:mr-2.5 first-letter:font-serif first-letter:text-4xl first-letter:leading-none first-letter:text-amber-800"
                          : undefined
                      }
                    />
                  );
                })}
              </div>
              {/* Bottom Story Navigation */}
              <div className="mt-10 flex items-center justify-between border-t border-stone-200/70 pt-6">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedStoryIndex(
                      selectedStoryIndex === 0
                        ? storyList.length - 1
                        : selectedStoryIndex - 1,
                    )
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-800 transition-colors hover:border-stone-900 hover:text-stone-950"
                >
                  <ChevronLeft className="h-4 w-4" /> Previous
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedStoryIndex(null)}
                  className="cursor-pointer text-sm font-medium text-stone-600 transition-colors hover:text-stone-950"
                >
                  All Stories
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setSelectedStoryIndex(
                      selectedStoryIndex === storyList.length - 1
                        ? 0
                        : selectedStoryIndex + 1,
                    )
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-800 transition-colors hover:border-stone-900 hover:text-stone-950"
                >
                  Next <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </article>
        ) : (
          <div className="divide-y divide-stone-200/80 border-t border-b border-stone-200/80">
            {storyList.map((story, index) => (
              <button
                key={story.title}
                type="button"
                onClick={() => setSelectedStoryIndex(index)}
                className="group grid w-full cursor-pointer grid-cols-1 items-center gap-2 px-3 py-6 text-left transition-colors hover:bg-stone-200/40 md:grid-cols-12 md:gap-6"
              >
                <div className="md:col-span-4">
                  <span className="block text-xs font-bold text-amber-700">
                    {story.year}
                    {story.genre ? ` \u00B7 ${story.genre}` : ""}
                  </span>
                  <h3 className="mt-0.5 font-serif text-xl font-normal text-stone-900 group-hover:text-amber-800">
                    {story.title}
                  </h3>
                </div>

                <p className="text-base leading-relaxed text-stone-600 sm:text-[1.08rem] md:col-span-6">
                  {story.description}
                </p>

                <div className="mt-2 flex items-center gap-1 text-base font-medium text-stone-900 md:col-span-2 md:mt-0 md:justify-end">
                  <span>Read</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </button>
            ))}
          </div>
        ))}

      {/* Tab 2: Genre Index Sidebar + Poetry Carousel */}
      {activeTab === WritingTab.Poetry && currentPoem && (
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12">
          {/* Left Selection Bar Grouped by Genre */}
          <aside
            aria-label="Poems by genre"
            className="rounded-xl border border-stone-200/90 bg-white/60 p-6 md:col-span-3"
          >
            <div className="space-y-6">
              {groupedPoems.map(([genre, entries]) => (
                <div key={genre}>
                  <h3 className="mb-2.5 border-b border-stone-200/80 pb-1.5 text-xs font-bold tracking-[0.14em] text-amber-700 uppercase">
                    {genre}
                  </h3>
                  <ul className="space-y-1">
                    {entries.map(({ poem, index }) => {
                      const isSelected = index === poemIndex;
                      return (
                        <li key={poem.title}>
                          <button
                            type="button"
                            onClick={() => setPoemIndex(index)}
                            className={`flex w-full cursor-pointer items-baseline justify-between gap-3 rounded-md px-2.5 py-2 text-left transition-colors ${isSelected
                              ? "bg-stone-900 text-white"
                              : "text-stone-700 hover:bg-stone-200/60 hover:text-stone-950"
                              }`}
                          >
                            <span className="font-serif text-base font-normal">
                              {poem.title}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </aside>

          {/* Right Carousel Reader */}
          <div className="rounded-xl border border-stone-200/90 bg-white/80 p-6 shadow-xs sm:p-10 md:col-span-9">
            <div className={currentPoem.shaped ? "w-full" : "mx-auto max-w-xl"}>
              <div className="mb-6 flex items-center justify-between border-b border-stone-200/70 pb-4">
                <div>
                  <span className="block text-xs font-bold tracking-wider text-amber-700">
                    {currentPoem.genre} &middot; {currentPoem.year}
                  </span>
                  <h3 className="mt-0.5 font-serif text-2xl font-normal text-stone-900">
                    {currentPoem.title}
                  </h3>
                </div>
                <span className="text-sm text-stone-400">
                  {currentOrderedPos + 1} / {orderedIndices.length}
                </span>
              </div>

              {/* Poem Body: Shaped Monospace Box vs Standard Serif Stanzas */}
              {currentPoem.shaped ? (
                <ShapedPoem
                  title={currentPoem.title}
                  lines={currentPoem.lines}
                />
              ) : (
                <div className="min-h-[220px] space-y-1.5 font-serif text-lg leading-relaxed text-stone-700 sm:text-[1.2rem]">
                  {currentPoem.lines.map((line, idx) =>
                    line === "" ? (
                      <div key={idx} className="h-4" aria-hidden="true" />
                    ) : (
                      <FadeInPoemLine
                        key={`${currentPoem.title}-${idx}`}
                        line={line}
                        delayMs={idx * 70}
                      />
                    ),
                  )}
                </div>
              )}

              {/* Carousel Controls */}
              <div className="mt-10 flex items-center justify-between gap-3 border-t border-stone-200/70 pt-6">
                <button
                  type="button"
                  onClick={handlePrevPoem}
                  aria-label="Previous poem"
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-stone-300 bg-white p-2 text-sm font-medium text-stone-800 transition-colors hover:border-stone-900 hover:text-stone-950 sm:px-4 sm:py-2"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span className="hidden sm:inline">Previous</span>
                </button>

                {/* Pagination Dots */}
                <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
                  {orderedIndices.map((idx) => (
                    <button
                      key={poems[idx].title}
                      type="button"
                      onClick={() => setPoemIndex(idx)}
                      aria-label={`Read ${poems[idx].title}`}
                      className={`h-2 cursor-pointer rounded-full transition-all ${idx === poemIndex
                        ? "w-5 bg-amber-700 sm:w-6"
                        : "w-2 bg-stone-300 hover:bg-stone-400"
                        }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleNextPoem}
                  aria-label="Next poem"
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-stone-300 bg-white p-2 text-sm font-medium text-stone-800 transition-colors hover:border-stone-900 hover:text-stone-950 sm:px-4 sm:py-2"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
