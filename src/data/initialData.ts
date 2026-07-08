import { Sermon, ChurchEvent, StoreItem, NewsArticle, MediaItem, Testimony, PrayerRequest } from '../types';

export const INITIAL_SERMONS: Sermon[] = [
  {
    id: 's1',
    title: 'Walking in Your Divine Vision',
    speaker: 'Pastor Emmanuel Chris',
    date: '2026-07-05',
    type: 'video',
    topic: 'Vision & Destiny',
    description: 'Discover how alignment with God\'s divine plan opens doors of extraordinary breakthroughs in your daily life. This message unlocks the secret of finding and walking in your vision.',
    url: 'https://www.w3schools.com/html/mov_bbb.mp4', // Safe mock video stream
    thumbnail: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 's2',
    title: 'Unwavering Faith in Challenging Seasons',
    speaker: 'Pastor Emmanuel Chris',
    date: '2026-06-28',
    type: 'audio',
    topic: 'Faith & Perseverance',
    description: 'A powerful teaching on holding fast to God\'s promises when circumstances scream otherwise. Faith is the anchor of the soul.',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', // Safe mock audio stream
    thumbnail: 'https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 's3',
    title: 'The Grace Covenant',
    speaker: 'Pastor Emmanuel Chris',
    date: '2026-06-21',
    type: 'written',
    topic: 'Grace',
    description: 'A comprehensive written study on the covenant of grace, showing why we no longer struggle under the law but reign through righteousness.',
    url: `THE GRACE COVENANT: REIGNING IN LIFE THROUGH FAITH

Grace is not just a theological concept; it is the active power of God at work in the believer's life. In Roman 5:17, the scripture declares: "For if by the one man's offense death reigned through the one, much more those who receive abundance of grace and of the gift of righteousness will reign in life through the One, Jesus Christ."

1. UNDERSTANDING THE COVENANT
The old covenant was based on human performance, demand, and standard. It exposed human limitations and shortcomings. In contrast, the Grace Covenant is built upon God’s supply and Jesus' finished work. When Jesus cried out "It is finished" (John 19:30), He completed the work required for our redemption.

2. RECEIVING VS. EARNING
The key to walking in the fullness of God's blessing is understanding that grace cannot be earned. It is a gift. The text says "those who RECEIVE." When we shift from an "earning" mentality to a "receiving" mentality, we unlock the supernatural flow of favor.

3. REIGNING IN LIFE
To reign in life means to have dominion over sickness, poverty, depression, and defeat. You are not destined to be a victim of circumstances. You are called to rule and reign. Through the Grace Covenant, you are equipped with the authority of Jesus to speak to mountains and watch them move.

Reflect on this truth today: You are highly favored, deeply loved, and completely secure under the Grace Covenant!`,
    thumbnail: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 's4',
    title: 'Restoring the Broken Altars',
    speaker: 'Evang. Sarah Jenkins',
    date: '2026-06-14',
    type: 'video',
    topic: 'Prayer & Revival',
    description: 'An urgent call to prayer and dedication. Revival begins when we rebuild our personal communion with the Holy Spirit.',
    url: 'https://www.w3schools.com/html/movie.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=800&q=80'
  }
];

export const INITIAL_EVENTS: ChurchEvent[] = [
  {
    id: 'e1',
    title: 'Supernatural Grace Crusade 2026',
    date: '2026-08-15',
    time: '18:00',
    location: 'Main Exhibition Hall & Live Online',
    description: 'Join Pastor Emmanuel Chris and guest ministers for 3 days of powerful word, prophetic release, and miracles. Expect salvation, healing, and absolute deliverance.',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
    registrationRequired: true,
    registeredEmails: []
  },
  {
    id: 'e2',
    title: 'Empowered Leaders & Couples Summit',
    date: '2026-07-24',
    time: '09:00',
    location: 'Church Family Auditorium',
    description: 'A transformative 2-day session focusing on building solid leadership foundations, marital alignment, and kingdom wealth creation in modern times.',
    image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1200&q=80',
    registrationRequired: true,
    registeredEmails: []
  },
  {
    id: 'e3',
    title: 'Weekly Sunday Glory Service',
    date: '2026-07-12',
    time: '08:30',
    location: 'Cathedral of Revelation, Main Sanctuary',
    description: 'Experience an atmosphere of intense worship, a transformative word, and direct ministering to individual needs. Come with expectation!',
    image: 'https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&w=1200&q=80',
    registrationRequired: false,
    registeredEmails: []
  }
];

export const INITIAL_STORE: StoreItem[] = [
  {
    id: 'st1',
    title: 'Unleashing The Prophet Within (Hardcover)',
    category: 'book',
    price: 14.99,
    description: 'Pastor Emmanuel Chris\'s bestselling book outlining biblical pathways to activating spiritual sight, hearing God\'s voice, and declaring prophecy.',
    image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'st2',
    title: 'CRIC Branded Faith Anointed Hoodie',
    category: 'merchandise',
    price: 34.99,
    description: 'Premium quality soft cotton hoodies displaying "WALK BY FAITH, NOT BY SIGHT" and the church seal. Perfect for winter fellowships.',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'st3',
    title: 'Victory Devotional & Prayer Journal (PDF Guide)',
    category: 'digital',
    price: 4.99,
    description: 'A 90-day interactive digital guide filled with scripture readings, daily prayer declarations, and sections for journaling personal revelations.',
    image: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=600&q=80',
    fileUrl: '#'
  },
  {
    id: 'st4',
    title: 'Atmosphere of Miracles - Audio Teaching Set',
    category: 'teaching',
    price: 19.99,
    description: 'A comprehensive 8-part audio teaching collection focusing on faith-building principles, healing ministry, and authority in Christ.',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=600&q=80'
  }
];

export const INITIAL_NEWS: NewsArticle[] = [
  {
    id: 'n1',
    title: 'Crusade Outreach: 500+ Families Supported',
    category: 'update',
    date: '2026-07-01',
    author: 'Deaconess Lydia Cole',
    content: 'Our missionary and mercy wings team successfully reached over 500 families in the suburbs this weekend, distributing food items, hygiene supplies, and Bibles, accompanied by street-evangelism that led 87 precious souls to Christ.',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'n2',
    title: 'The Seed of Faith - Morning Devotional',
    category: 'devotional',
    date: '2026-07-07',
    author: 'Pastor Emmanuel Chris',
    content: 'Dearly beloved, never underestimate the power of a tiny seed. Jesus said in Matthew 17:20 that faith as small as a mustard seed can move mountains. A seed of faith is not characterized by its size, but by its connection to the Source. Place your hope in God\'s power today and watch mountains disintegrate.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'n3',
    title: 'CRIC Youth Camp 2026 Registrations Open',
    category: 'announcement',
    date: '2026-06-25',
    author: 'Youth Pastor Timothy Adams',
    content: 'We are thrilled to open the official registration for CRIC Camp 2026: "Ignited". Scheduled for September, this weekend camp will feature energetic sports, campfire devotionals, and intense revival meetings for ages 13-24.',
    image: 'https://images.unsplash.com/photo-1526976775576-f15989d58bfa?auto=format&fit=crop&w=800&q=80'
  }
];

export const INITIAL_MEDIA: MediaItem[] = [
  {
    id: 'm1',
    title: 'Worship Atmosphere - Youth Conference',
    type: 'photo',
    url: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=800&q=80',
    category: 'worship',
    date: '2026-06-12'
  },
  {
    id: 'm2',
    title: 'Outreach Food & Word Mission',
    type: 'photo',
    url: 'https://images.unsplash.com/photo-1469571486040-0b9b17502cd1?auto=format&fit=crop&w=800&q=80',
    category: 'outreach',
    date: '2026-06-20'
  },
  {
    id: 'm3',
    title: 'Leadership Summit Masterclass Panel',
    type: 'photo',
    url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
    category: 'conference',
    date: '2026-05-30'
  }
];

export const INITIAL_TESTIMONIES: Testimony[] = [
  {
    id: 't1',
    name: 'Brother Joshua Miller',
    content: 'For three years, I suffered from severe chronic back pain that restricted my ability to work. During the Crusade, as Pastor Emmanuel prayed, I felt an intense warmth flow through my spine. I stood up, walked, ran, and realized I was completely healed! Glory to God!',
    date: '2026-07-02',
    approved: true
  },
  {
    id: 't2',
    name: 'Sister Rachel Davies',
    content: 'I was seeking employment for over nine months. After submitting a prayer request on this portal and joining the weekly faith service, I was miraculously called for a job interview and offered a senior managerial role the very next day, exceeding all my expectations!',
    date: '2026-06-29',
    approved: true
  }
];

export const INITIAL_PRAYERS: PrayerRequest[] = [
  {
    id: 'p1',
    name: 'Anonymous sister',
    request: 'Please pray for my mother who is undergoing surgery on Tuesday. We stand on God\'s word for divine guidance of the surgeons and absolute healing.',
    date: '2026-07-07',
    isPrivate: false,
    status: 'prayed'
  }
];
