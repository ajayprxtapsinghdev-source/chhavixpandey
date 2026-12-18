// Every special occasion lives here. Add a new entry (newest first) when the
// next one comes around, then point its `id` at a page in App.jsx.
const occasions = [
  {
    id: 'first-meeting',
    status: 'new',
    date: '18 December',
    eyebrow: 'A new chapter',
    title: 'The Day We Met',
    blurb: 'Of all the days in the year, this is where we began.',
    cta: 'Open this chapter'
  },
  {
    id: 'birthday',
    status: 'celebrated',
    date: '30 September 2026',
    eyebrow: 'Chapter 27',
    title: 'Her Birthday',
    blurb: 'A story in five worlds, still being written.',
    cta: 'Relive the birthday'
  }
];

// ---------- 18 December page ----------
export const firstMeeting = {
  date: '18 DECEMBER',
  title: 'The Day We Met',

  // What the fireflies write in the sky at night (keep it short, about 12 letters max)
  fireflyText: 'for you',

  // Music player at the top. Put the song file in public/music/ and match the name here.
  music: {
    src: '/music/i_like_me_better.mp3',
    title: 'I Like Me Better'
  },

  // The pop-up that slides in from the side
  popup: {
    delaySeconds: 30,
    teaser: 'Love the flowers?',
    ask: 'Can I say something?',
    button: 'Tell me',

    // ✏️ YOUR MESSAGE GOES HERE. Each string is its own paragraph.
    message: [
  `So, what do I say when days like these come our way?

Can you believe it has been 9 years? The goal was always to last longer than that. And somehow, what I find myself thinking now is that, if not us, at least our love has crossed that mark. Maybe that’s its own kind of forever.

We haven’t been U and I for years now, but one thing that gives me the most peace is knowing how much we’ve grown. From those little munchkins we were 9 years ago to the people we are today. And perhaps even from the 9-year-ago versions of us, those little 9-year-old munchkins 17 years ago, who didn’t quite know what love was, yet somehow chose it for each other.

I love the way you exist in my world. I don’t think I’ll ever be able to put the reality of that into words. Some things are just too beautiful, too deeply rooted, to ever be explained properly.

It used to be so hard for me to express all of this after us stopped being us. From being people on a break, to hurting each other, to somehow becoming absolute legends as exes. What a journey we’ve had, huh? And through all of it, I don’t think the love ever really knew how to leave.

And somewhere in the middle of all these years, I owe you an apology. For the times I wasn’t the right person at the right time, for the moments I couldn’t be what you needed, and for the ways I may have made things harder than they had to be. I’m sorry for the things I got wrong, especially when they mattered the most. I wish I had known better then.

Maybe that’s what I want to celebrate today. Not what we couldn’t be, not what we lost, but everything we were, everything we became, and the little pieces of each other that will always remain.

That day is engraved in my heart. I hope it has found a little home in yours too. Some memories aren’t meant to fade; they’re meant to be cherished, revisited and smiled upon, no matter how much life changes around them.

Love you, my Chaz.

To you, my forever love. ❤️

Just exist. Keep being that smile, that bloom, that beautiful little reminder that somewhere in this rather complicated world, something so lovely once existed and still does, in its own way. Even if today it’s a little more like a bloom beside a shredded heart. ❣️

Here’s to cherishing us, even if we’re no longer together. To nine years of a story that didn’t quite follow the plan, but will always have a place in my heart.

And if there’s one thing I hope you never doubt, it’s that having loved you will always be one of the most beautiful parts of my existence.`
],
    signOff: '— me'
  }
};

export default occasions;
