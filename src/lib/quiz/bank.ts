import type { Question } from "./types";

/** One correct choice, index `answer`. Display code shuffles these. */
export const QUESTIONS: Question[] = [
  // —— Tech regular ——
  q("tech-r1", "tech", "regular", "What does CPU stand for?", ["Central Processing Unit", "Computer Personal Utility", "Core Program Upload", "Central Power Unit"], 0, "The CPU is the chip that executes instructions in a computer."),
  q("tech-r2", "tech", "regular", "Which of these is a web browser?", ["Firefox", "Linux", "Python", "HDMI"], 0, "Firefox is a browser. Linux is an operating system, Python a language, HDMI a cable standard."),
  q("tech-r3", "tech", "regular", "What does Wi-Fi mainly let a device do?", ["Connect to a network without cables", "Charge its battery faster", "Print without ink", "Store photos on film"], 0, "Wi-Fi is a wireless local network, usually linked onward to the internet."),
  q("tech-r4", "tech", "regular", "Which company makes the iPhone?", ["Apple", "Samsung", "Google", "Microsoft"], 0, "Apple designs the iPhone. Samsung, Google, and Microsoft make competing phones or software."),
  q("tech-r5", "tech", "regular", "A password manager is mainly used to…", ["Store unique passwords safely", "Speed up downloads", "Block all ads", "Replace two-factor codes forever"], 0, "A manager remembers long unique passwords so you do not reuse one everywhere."),
  q("tech-r6", "tech", "regular", "HTML is the language used to…", ["Structure a web page", "Paint oil portraits", "Cool a processor", "Route airplanes"], 0, "HTML marks up headings, paragraphs, links, and other page structure."),
  q("tech-r7", "tech", "regular", "Which storage is typically fastest for launching apps?", ["An SSD", "A DVD", "A floppy disk", "Magnetic tape"], 0, "Solid-state drives have no spinning platter, so they read data much faster than optical discs or tape."),
  q("tech-r8", "tech", "regular", "What is a common file extension for a photo?", [".jpg", ".mp3", ".docx", ".exe"], 0, "JPEG (.jpg) is a widely used photo format. MP3 is audio, DOCX a document, EXE a program."),

  // Tech big
  q("tech-b1", "tech", "big", "In public-key cryptography, which key can safely be shared?", ["The public key", "The private key", "Both keys equally", "Neither key, ever"], 0, "Anyone may use your public key to encrypt a message only your private key can open."),
  q("tech-b2", "tech", "big", "What does a DNS lookup primarily translate?", ["A domain name into an IP address", "A photo into a vector drawing", "Wi-Fi into Bluetooth", "A password into a username"], 0, "DNS is the internet's phone book: names like example.com become numeric addresses."),
  q("tech-b3", "tech", "big", "Which statement about HTTPS is most accurate?", ["It encrypts traffic between browser and site", "It makes every website true", "It removes the need for passwords", "It only works on mobile data"], 0, "HTTPS protects the connection. It does not guarantee the site's content is honest."),
  q("tech-b4", "tech", "big", "A 'hash' of a password, done correctly, is…", ["A one-way fingerprint, not the password itself", "The password written backwards", "A copy stored in the browser bar", "Always exactly 4 characters"], 0, "Sites should store a slow hash, so a leak does not hand over the raw password."),
  q("tech-b5", "tech", "big", "Why can two computers with the same clock still disagree about 'now' on the web?", ["Clocks drift, so protocols sync them", "The internet has no clocks at all", "Browsers ignore timestamps", "Only one computer may be online"], 0, "Quartz clocks wander. NTP and similar protocols continually correct them."),

  // Nature regular
  q("nat-r1", "nature", "regular", "Photosynthesis mainly lets a plant…", ["Make food using light", "Hear approaching animals", "Breathe underwater only", "Grow without water"], 0, "Chlorophyll captures light energy to build sugars from carbon dioxide and water."),
  q("nat-r2", "nature", "regular", "Which animal is a mammal?", ["A dolphin", "A shark", "A penguin", "A frog"], 0, "Dolphins are warm-blooded, breathe air, and nurse their young. Sharks are fish."),
  q("nat-r3", "nature", "regular", "What do bees often carry from flower to flower?", ["Pollen", "Sand", "Salt", "Feathers"], 0, "Pollen sticks to bees and fertilizes other flowers, which is why bees matter to crops."),
  q("nat-r4", "nature", "regular", "A deciduous tree typically…", ["Drops its leaves for part of the year", "Keeps needles all winter only", "Lives entirely underground", "Never grows wood"], 0, "Oaks and maples shed leaves seasonally. Pines are mostly evergreen."),
  q("nat-r5", "nature", "regular", "Which habitat is a coral reef closest to?", ["A shallow tropical sea", "A high desert dune", "The inside of a cave", "A frozen lake surface"], 0, "Reef-building corals need warm, sunlit, salty water."),
  q("nat-r6", "nature", "regular", "An herbivore eats mostly…", ["Plants", "Only other animals", "Rocks", "Sunlight directly"], 0, "Herbivores, such as deer, feed on plant material. Carnivores eat animals."),
  q("nat-r7", "nature", "regular", "What is a tadpole?", ["A young frog or toad", "A baby turtle's shell", "A kind of seed", "An adult eagle"], 0, "Tadpoles hatch from eggs and later grow legs as they become frogs or toads."),
  q("nat-r8", "nature", "regular", "Which gas do animals usually breathe in to live?", ["Oxygen", "Helium", "Methane", "Neon"], 0, "Cells use oxygen to release energy from food. Plants also use oxygen when they respire."),

  q("nat-b1", "nature", "big", "Why are keystone species especially important?", ["Their loss reshapes the whole community", "They are always the largest animal", "They never interact with others", "They live only one day"], 0, "Sea otters and wolves can hold a food web in shape even if they are not the most numerous."),
  q("nat-b2", "nature", "big", "Mycorrhizal fungi mainly help many plants by…", ["Extending roots' reach for water and nutrients", "Replacing leaves with mushrooms", "Blocking all sunlight", "Turning flowers into insects"], 0, "Fungal threads trade minerals for sugars the plant made."),
  q("nat-b3", "nature", "big", "A species described as endemic to an island is one that…", ["Lives naturally nowhere else", "Visits the island once a century", "Was invented in a lab", "Cannot be named"], 0, "Endemic means the native range is limited to that place, so habitat loss hits harder."),
  q("nat-b4", "nature", "big", "Why do some desert plants open stomata at night?", ["To take in CO₂ while losing less water", "To see the stars", "To attract bats with light", "Because roots only grow at night"], 0, "CAM photosynthesis stores carbon overnight and seals pores in the hot day."),
  q("nat-b5", "nature", "big", "What is the main role of decomposers in a forest?", ["Break dead matter into nutrients", "Hunt only the top predator", "Produce all the rainfall", "Stop trees from seeding"], 0, "Fungi and bacteria recycle nitrogen and carbon that living plants can use again."),

  // Weather regular
  q("wx-r1", "weather", "regular", "A thermometer measures…", ["Temperature", "Wind direction only", "Earthquake strength", "Ocean depth"], 0, "Thermometers track how hot or cold the air, or another substance, is."),
  q("wx-r2", "weather", "regular", "Rain forms when cloud droplets…", ["Grow heavy enough to fall", "Turn into pure oxygen", "Freeze the ground instantly", "Stop all wind"], 0, "Tiny droplets collide and coalesce until gravity wins."),
  q("wx-r3", "weather", "regular", "Which cloud name is linked with thunderstorms?", ["Cumulonimbus", "Cirrus", "Stratus", "Contrail"], 0, "Cumulonimbus towers can bring heavy rain, lightning, and hail. Cirrus are thin and high."),
  q("wx-r4", "weather", "regular", "A barometer is used to measure…", ["Air pressure", "Pollen count only", "Sunspot number", "Tide height on the Moon"], 0, "Falling pressure often hints that stormier weather is on the way."),
  q("wx-r5", "weather", "regular", "Wind is moving…", ["Air", "Only ocean water", "Moonlight", "Soil"], 0, "Wind is air flowing from higher pressure toward lower pressure."),
  q("wx-r6", "weather", "regular", "Snow is precipitation that reaches the ground as…", ["Ice crystals", "Liquid drops only", "Sand", "Ash"], 0, "If the air stays cold enough, ice crystals do not melt into rain before landing."),
  q("wx-r7", "weather", "regular", "The eye of a hurricane is typically…", ["Calmer than the surrounding wall", "The windiest part", "Always over land", "Filled with hail only"], 0, "The eye is a relatively quiet center, ringed by the violent eyewall."),
  q("wx-r8", "weather", "regular", "Humidity describes…", ["How much water vapor is in the air", "How bright the Moon is", "The age of a cloud", "Soil color"], 0, "High relative humidity means the air is closer to holding all the vapor it can at that temperature."),

  q("wx-b1", "weather", "big", "Why does a cold front often bring a sharper change than a warm front?", ["Dense cold air wedges under warmer air quickly", "Cold air always rises faster than warm air", "Warm fronts cannot make clouds", "Fronts only exist over oceans"], 0, "Cold air is denser, so it lifts the warmer air ahead of it more abruptly."),
  q("wx-b2", "weather", "big", "The Coriolis effect helps explain why…", ["Large storms spin", "Rain is always acidic", "Thermometers need batteries", "Clouds are white"], 0, "Earth's rotation deflects moving air, so cyclones rotate rather than flow straight."),
  q("wx-b3", "weather", "big", "A temperature inversion can trap pollution because…", ["Warmer air sits above cooler air and blocks rising motion", "Inversions remove all oxygen", "Wind always stops at noon", "Smog is heavier than rock"], 0, "Normally warm air near the ground rises and mixes. An inversion caps that mixing."),
  q("wx-b4", "weather", "big", "Why is the sky often blue in daytime?", ["Air scatters shorter blue wavelengths more", "The ocean reflects upward only", "Ozone is painted blue", "The Sun emits only blue light"], 0, "Rayleigh scattering sends blue light around the sky; at sunset the path is longer and reds remain."),
  q("wx-b5", "weather", "big", "Dew point is best described as…", ["The temperature where air would become saturated", "The hottest hour of the day", "Wind speed at 10 meters", "The freezing point of steel"], 0, "If air cools to its dew point, water vapor starts condensing into dew, fog, or cloud."),

  // Film regular
  q("fm-r1", "film", "regular", "A storyboard is mainly…", ["Drawn panels that plan shots", "The final cinema screen", "A type of microphone", "The movie's budget spreadsheet only"], 0, "Directors and artists sketch each shot before cameras roll."),
  q("fm-r2", "film", "regular", "What does a clapperboard help with?", ["Syncing picture and sound", "Painting the set green", "Writing the script", "Selling tickets"], 0, "The clap gives editors a sharp picture-and-sound mark to line up takes."),
  q("fm-r3", "film", "regular", "A close-up shot usually emphasizes…", ["A face or small detail", "An entire city from the air", "Only the credits", "The theater seats"], 0, "Close-ups pull attention to expression or an object that matters to the story."),
  q("fm-r4", "film", "regular", "Editing in film is the work of…", ["Choosing and joining shots", "Building the camera lens from sand", "Only composing the score", "Printing posters"], 0, "Editors shape rhythm, performance, and story by how shots are cut together."),
  q("fm-r5", "film", "regular", "A boom operator typically holds…", ["A microphone on a pole", "The lead actor's costume", "The box-office cash", "Only the end credits"], 0, "The boom keeps the mic just out of frame while following dialogue."),
  q("fm-r6", "film", "regular", "'Cut' on a set usually means…", ["Stop the take", "Start rolling immediately", "Turn off all lights forever", "Print the poster"], 0, "The director calls cut when the shot should end."),
  q("fm-r7", "film", "regular", "A wide shot is useful when you want to show…", ["Where characters are in a space", "Only a single eyelash", "The sound mixer's notes", "Nothing but black"], 0, "Wide frames establish location and the relationship between people and place."),
  q("fm-r8", "film", "regular", "Foley artists create…", ["Everyday sounds performed to picture", "The film's legal contracts", "Only the opening logo", "Camera batteries"], 0, "Footsteps, cloth, and clinks are often remade in a studio so they sound clean."),

  q("fm-b1", "film", "big", "The 180-degree rule is meant to…", ["Keep screen direction consistent for the viewer", "Limit movies to 180 minutes", "Ban all camera movement", "Require exactly 180 extras"], 0, "Staying on one side of an imaginary line stops characters from seeming to swap places."),
  q("fm-b2", "film", "big", "Why do filmmakers use a green screen?", ["To replace the background later", "Because green film is cheaper to buy", "To make actors invisible on set", "To measure box office"], 0, "A flat color that is rare in skin and costumes is easy to key out in post."),
  q("fm-b3", "film", "big", "Depth of field describes…", ["How much of the image is in acceptable focus", "How deep the theater is", "The length of the script", "Only the height of the camera"], 0, "A shallow depth of field isolates a subject; a deep one keeps foreground and background sharp."),
  q("fm-b4", "film", "big", "A jump cut is a cut that…", ["Breaks continuity of time or position abruptly", "Always lasts one hour", "Must include a helicopter", "Is filmed only at night"], 0, "Jump cuts snap between similar framings and can feel energetic or unsettling on purpose."),
  q("fm-b5", "film", "big", "In three-point lighting, the backlight mainly…", ["Separates the subject from the background", "Replaces the script supervisor", "Erases all shadows on set", "Records the dialogue"], 0, "A rim or hair light keeps a person from blending into a dark set."),

  // Celebrities regular — public, age-appropriate facts
  q("ce-r1", "celebs", "regular", "Beyoncé is best known as…", ["A singer and performer", "A Formula 1 engineer", "A deep-sea cartographer", "A chess world champion"], 0, "Beyoncé rose to fame with Destiny's Child and as a solo recording artist."),
  q("ce-r2", "celebs", "regular", "Taylor Swift is primarily known for…", ["Songwriting and pop music", "Professional basketball", "Directing nature documentaries only", "Designing bridges"], 0, "Swift is a singer-songwriter whose albums and tours have a huge public following."),
  q("ce-r3", "celebs", "regular", "Serena Williams is celebrated for her career in…", ["Tennis", "Alpine skiing", "Sailing", "Archery"], 0, "Williams won 23 Grand Slam singles titles, a record in the Open Era."),
  q("ce-r4", "celebs", "regular", "The actor known for playing Iron Man in the Marvel films is…", ["Robert Downey Jr.", "Chris Hemsworth", "Tom Holland", "Mark Ruffalo"], 0, "Downey played Tony Stark. Hemsworth is Thor, Holland is Spider-Man, Ruffalo is Hulk."),
  q("ce-r5", "celebs", "regular", "Oprah Winfrey became widely known through…", ["A long-running talk show", "Coaching the Olympics swim team", "Inventing the telephone", "Flying the first Moon landing"], 0, "The Oprah Winfrey Show ran for 25 seasons and made her a major media figure."),
  q("ce-r6", "celebs", "regular", "Lionel Messi is famous as…", ["A football (soccer) player", "A film editor", "A meteorologist", "A ballet choreographer"], 0, "Messi is an Argentine forward, long associated with Barcelona and later Inter Miami, and a World Cup winner."),
  q("ce-r7", "celebs", "regular", "Who hosted the late-night show The Tonight Show for many years after Jay Leno's main run, starting in 2014?", ["Jimmy Fallon", "Stephen Colbert", "James Corden", "Trevor Noah"], 0, "Fallon took over The Tonight Show in 2014. Colbert hosts The Late Show."),
  q("ce-r8", "celebs", "regular", "Malala Yousafzai is widely known for…", ["Advocating for girls' education", "Winning an Olympic sprint", "Composing film scores", "Mapping the ocean floor"], 0, "She survived an attack in Pakistan and became a global voice for schooling, later a Nobel laureate."),

  q("ce-b1", "celebs", "big", "Which artist released the 1982 album Thriller?", ["Michael Jackson", "Prince", "Madonna", "Whitney Houston"], 0, "Thriller became the best-selling album in history and reshaped the music video."),
  q("ce-b2", "celebs", "big", "Meryl Streep is especially noted for…", ["A long run of acclaimed film roles", "Coaching a World Cup squad", "Founding a space agency", "Inventing 3D animation"], 0, "Streep has received more Academy Award acting nominations than any other performer."),
  q("ce-b3", "celebs", "big", "The author of the Harry Potter novels is…", ["J.K. Rowling", "Suzanne Collins", "Rick Riordan", "Roald Dahl"], 0, "Rowling wrote the seven Harry Potter books. Collins wrote The Hunger Games."),
  q("ce-b4", "celebs", "big", "Pelé, who died in 2022, was a legendary player of which sport?", ["Football (soccer)", "American football", "Cricket", "Ice hockey"], 0, "The Brazilian forward won three World Cups and is one of the most famous athletes of the 20th century."),
  q("ce-b5", "celebs", "big", "Hayao Miyazaki is best known as…", ["A Studio Ghibli animation director", "A NASA flight director", "A Nobel-winning chemist", "An Olympic diver"], 0, "Films such as Spirited Away made Miyazaki one of animation's most respected directors."),

  // Space regular
  q("sp-r1", "space", "regular", "Which planet is closest to the Sun?", ["Mercury", "Venus", "Earth", "Mars"], 0, "Mercury orbits nearest the Sun. Venus is next, then Earth."),
  q("sp-r2", "space", "regular", "Earth has how many moons that people usually mean?", ["One", "Four", "None", "Twelve"], 0, "Earth's natural satellite is the Moon. A few tiny temporary objects are not counted as moons in everyday use."),
  q("sp-r3", "space", "regular", "The Sun is a…", ["Star", "Planet", "Comet", "Galaxy"], 0, "The Sun is a star: a huge ball of hot gas fusing hydrogen in its core."),
  q("sp-r4", "space", "regular", "Which is the largest planet in our solar system?", ["Jupiter", "Saturn", "Neptune", "Mars"], 0, "Jupiter is a gas giant more massive than all the other planets combined."),
  q("sp-r5", "space", "regular", "Astronauts see stars from space against…", ["A black sky", "A bright blue daytime sky all the time", "Solid white", "A green curtain"], 0, "Without air to scatter sunlight, space looks black even when the Sun is shining nearby."),
  q("sp-r6", "space", "regular", "A light-year measures…", ["Distance", "Time on a clock", "Temperature", "Mass"], 0, "It is how far light travels in one year, used because space distances are enormous."),
  q("sp-r7", "space", "regular", "Saturn is famous for its…", ["Rings", "Red spot only", "Single huge volcano", "Liquid oceans of water on the surface"], 0, "Saturn's bright rings are made mostly of ice chunks and dust."),
  q("sp-r8", "space", "regular", "The Milky Way is…", ["The galaxy that contains our solar system", "A single planet", "Earth's atmosphere", "A comet's tail"], 0, "Our Sun is one star among hundreds of billions in the Milky Way galaxy."),

  q("sp-b1", "space", "big", "Why is Venus hotter at the surface than Mercury?", ["A thick greenhouse atmosphere traps heat", "Venus is closer to the Sun", "Mercury has no day side", "Venus is made of lava only"], 0, "Mercury is nearer the Sun, but Venus's CO₂ blanket keeps the surface hotter."),
  q("sp-b2", "space", "big", "A neutron star is what remains after…", ["Some massive stars explode as supernovae", "A planet cools into rock", "Two comets gently merge", "The Sun becomes a black hole tomorrow"], 0, "The core collapses into extremely dense matter made mostly of neutrons. Not every supernova leaves one."),
  q("sp-b3", "space", "big", "Why do we always see the same face of the Moon?", ["It is tidally locked to Earth", "The far side does not exist", "Clouds hide the other face", "The Moon does not rotate at all relative to the stars"], 0, "The Moon rotates once per orbit, so one hemisphere stays toward Earth. It does rotate relative to the stars."),
  q("sp-b4", "space", "big", "What is a black hole's event horizon?", ["The boundary beyond which light cannot escape", "The brightest ring of a galaxy's arms", "A telescope's front glass", "The orbit of Pluto"], 0, "Inside that boundary, gravity is so strong that nothing, including light, gets back out."),
  q("sp-b5", "space", "big", "Redshift of a distant galaxy's light usually means…", ["It is moving away from us", "It is made of red paint", "Its stars have all gone out", "It is closer than the Moon"], 0, "Stretching wavelengths toward red is how we see the expansion of the universe."),

  // Science regular
  q("sc-r1", "science", "regular", "Water's chemical formula is…", ["H₂O", "CO₂", "NaCl", "O₂"], 0, "Each water molecule has two hydrogen atoms and one oxygen atom."),
  q("sc-r2", "science", "regular", "Which force keeps your feet on the ground?", ["Gravity", "Magnetism only", "Friction from the air alone", "Static electricity"], 0, "Earth's gravity pulls masses toward its center."),
  q("sc-r3", "science", "regular", "The three common states of matter taught first are…", ["Solid, liquid, and gas", "Hot, cold, and warm", "Red, green, and blue", "North, south, and east"], 0, "Plasma is a fourth important state, but solid, liquid, and gas are the everyday three."),
  q("sc-r4", "science", "regular", "A magnet's poles are called…", ["North and south", "East and west", "Up and in", "Hot and cold"], 0, "Opposite poles attract. Like poles repel."),
  q("sc-r5", "science", "regular", "Sound travels fastest through which of these, in ordinary conditions?", ["Steel", "Air", "A vacuum", "Nothing — sound needs no medium"], 0, "Particles in a solid are packed tightly, so vibrations pass quickly. Sound cannot cross a vacuum."),
  q("sc-r6", "science", "regular", "DNA is found in…", ["Living cells", "Only in rocks", "Only in lightning", "Empty space"], 0, "DNA carries genetic instructions in almost all known living things."),
  q("sc-r7", "science", "regular", "Boiling water on a stove is an example of…", ["A liquid becoming a gas", "A solid becoming a plasma", "A gas becoming metal", "Freezing"], 0, "At the boiling point, liquid water turns into water vapor."),
  q("sc-r8", "science", "regular", "An atom's nucleus contains…", ["Protons and neutrons", "Only electrons", "Only photons", "Whole molecules of water"], 0, "Electrons occupy the cloud around the nucleus, which holds protons and neutrons."),

  q("sc-b1", "science", "big", "Newton's first law says an object in motion…", ["Keeps moving unless a net force acts", "Must stop within one second", "Always speeds up", "Turns into energy and vanishes"], 0, "Inertia: without a net force, velocity does not change."),
  q("sc-b2", "science", "big", "Why does ice float on liquid water?", ["Solid water is less dense than liquid water", "Ice is warmer than water", "Lakes push ice upward with magnets", "Ice has no mass"], 0, "Hydrogen bonds hold ice in an open crystal, so a given volume weighs less than the liquid."),
  q("sc-b3", "science", "big", "The pH of a strong acid is…", ["Low, near 0 to 3", "Always exactly 7", "Above 12", "Impossible to measure"], 0, "pH 7 is neutral. Acids sit below 7; bases sit above."),
  q("sc-b4", "science", "big", "Electric current in a metal wire is mostly a flow of…", ["Electrons", "Protons through the air", "Neutrons", "Whole atoms leaving the wire"], 0, "Metal atoms stay put while loosely held electrons drift when a voltage is applied."),
  q("sc-b5", "science", "big", "A control group in an experiment is used to…", ["Compare against the thing being tested", "Guarantee the hypothesis is true", "Replace measurement", "Hide the results"], 0, "The control stays without the treatment so you can see what the treatment actually changed."),

  // Geography regular
  q("ge-r1", "geo", "regular", "The largest ocean on Earth is the…", ["Pacific", "Atlantic", "Indian", "Arctic"], 0, "The Pacific covers more area than all the land on Earth combined."),
  q("ge-r2", "geo", "regular", "Paris is the capital of…", ["France", "Spain", "Italy", "Belgium"], 0, "Paris sits on the Seine. Madrid, Rome, and Brussels are the other capitals."),
  q("ge-r3", "geo", "regular", "The Nile River is most associated with…", ["Northeastern Africa", "The middle of Australia", "Northern Canada only", "Japan"], 0, "The Nile flows north through countries including Uganda, Sudan, and Egypt."),
  q("ge-r4", "geo", "regular", "Mount Everest lies in the…", ["Himalayas", "Andes", "Alps", "Rockies"], 0, "Everest stands on the border of Nepal and the Tibet region of China, in the Himalayas."),
  q("ge-r5", "geo", "regular", "Which continent is also a single country?", ["Australia", "Europe", "Africa", "Asia"], 0, "Australia the country covers the mainland of the continent Australia."),
  q("ge-r6", "geo", "regular", "The equator is…", ["An imaginary line halfway between the poles", "The deepest ocean trench", "Earth's tallest mountain ridge", "The border of Antarctica"], 0, "Latitude 0° divides Earth into Northern and Southern Hemispheres."),
  q("ge-r7", "geo", "regular", "Tokyo is a major city in…", ["Japan", "China", "South Korea", "Thailand"], 0, "Tokyo is Japan's capital. Beijing, Seoul, and Bangkok are the others."),
  q("ge-r8", "geo", "regular", "The Sahara is a vast…", ["Desert in North Africa", "Rainforest in Brazil", "Ice sheet in Greenland only", "Coral sea"], 0, "The Sahara is the world's largest hot desert."),

  q("ge-b1", "geo", "big", "Why is most of the world's population in the Northern Hemisphere?", ["More of Earth's land area is north of the equator", "The south has no fresh water", "Gravity is weaker in the south", "The equator blocks migration"], 0, "About two-thirds of the land, and the largest population centers, sit north of the equator."),
  q("ge-b2", "geo", "big", "A strait is…", ["A narrow water passage between larger bodies of water", "The highest point of a mountain", "A kind of desert dune", "A political capital"], 0, "The Strait of Gibraltar links the Atlantic and the Mediterranean."),
  q("ge-b3", "geo", "big", "Istanbul sits on which two continents?", ["Europe and Asia", "Africa and Europe", "Asia and Australia", "North and South America"], 0, "The Bosphorus divides the European and Asian sides of the city."),
  q("ge-b4", "geo", "big", "The Ring of Fire is known for…", ["Many volcanoes and earthquakes around the Pacific", "A circle of deserts on the equator", "Permanent daylight", "The border of the European Union"], 0, "Tectonic plate boundaries circling the Pacific produce frequent quakes and eruptions."),
  q("ge-b5", "geo", "big", "Why do lines of longitude meet?", ["They converge at the poles", "They are all the same length and never meet", "Maps are always wrong", "They follow rivers"], 0, "Meridians run pole to pole, so the distance between them shrinks to zero at each pole."),

  // Sports regular
  q("so-r1", "sports", "regular", "In soccer, each team tries to score by…", ["Getting the ball into the opponent's goal", "Hitting a home run", "Sinking a free throw", "Crossing a finish line on skis"], 0, "A goal is scored when the whole ball crosses the goal line between the posts."),
  q("so-r2", "sports", "regular", "How many players from one basketball team are on the court at a time in standard play?", ["Five", "Eleven", "Six", "Nine"], 0, "Five a side. Eleven is a soccer starting lineup."),
  q("so-r3", "sports", "regular", "A marathon footrace is about…", ["26.2 miles (42.2 km)", "5 kilometers only", "100 meters", "1 mile"], 0, "The modern marathon distance was fixed at 26 miles 385 yards."),
  q("so-r4", "sports", "regular", "In tennis, a score of 'love' means…", ["Zero", "Game point", "Forty", "A let serve"], 0, "Love is zero. The points then go 15, 30, 40."),
  q("so-r5", "sports", "regular", "The Olympic rings are usually shown in how many interlocking rings?", ["Five", "Three", "Seven", "Two"], 0, "Five rings stand for the coming together of athletes from around the world."),
  q("so-r6", "sports", "regular", "In baseball, how many strikes make an out (with no fouls complicating the count)?", ["Three", "Two", "Four", "One"], 0, "Three strikes and the batter is out. Four balls mean a walk."),
  q("so-r7", "sports", "regular", "A hat-trick in soccer is…", ["Three goals by one player in a match", "Three yellow cards", "Winning three coins", "A type of helmet"], 0, "Scoring three times in one game is called a hat-trick in several sports."),
  q("so-r8", "sports", "regular", "Swimming races are often held in a…", ["Pool", "Velodrome", "Diamond", "Rink only"], 0, "Competitive swimming uses a pool with lanes. A velodrome is for track cycling."),

  q("so-b1", "sports", "big", "Offside in soccer is judged mainly relative to…", ["The second-to-last defender when the ball is played", "The referee's whistle only", "How fast the crowd cheers", "The goalkeeper's gloves"], 0, "A player can be offside if they are nearer the opponent's goal than both the ball and the second-to-last opponent at the moment of the pass."),
  q("so-b2", "sports", "big", "Why is a tie-break used in many tennis sets?", ["To finish a set that reaches 6–6 without playing forever", "To start every match", "To replace the net", "Because sets cannot reach six games"], 0, "At 6–6, a tie-break (often first to 7, win by 2) decides the set. Some finals still play an advantage set."),
  q("so-b3", "sports", "big", "In cricket, a century means a batter has scored…", ["100 runs in an innings", "100 wickets in one over", "10 runs", "A match lasting 100 days"], 0, "Reaching 100 runs is a century, a major individual mark."),
  q("so-b4", "sports", "big", "The Tour de France is primarily a race in…", ["Cycling", "Sailing", "Rowing", "Marathon running"], 0, "It is a multi-stage road cycling race held mostly in France each summer."),
  q("so-b5", "sports", "big", "A perfect game in baseball requires the pitcher to…", ["Retire every batter with nobody reaching base", "Hit three home runs", "Pitch exactly nine pitches", "Win by one run only"], 0, "No hits, walks, or errors may let a runner reach. It is rarer than a no-hitter."),

  // History regular
  q("hi-r1", "history", "regular", "The ancient pyramids at Giza were built in…", ["Egypt", "Mexico only", "Norway", "Japan"], 0, "The Giza pyramids stand near modern Cairo and date to Egypt's Old Kingdom."),
  q("hi-r2", "history", "regular", "World War II ended in…", ["1945", "1918", "1939", "1969"], 0, "The war in Europe ended in May 1945 and Japan surrendered in September 1945. 1918 ended World War I."),
  q("hi-r3", "history", "regular", "The first person to walk on the Moon was…", ["Neil Armstrong", "Buzz Aldrin", "Yuri Gagarin", "John Glenn"], 0, "Armstrong stepped out on 20 July 1969. Aldrin followed. Gagarin was the first person in orbit."),
  q("hi-r4", "history", "regular", "The Great Wall is in…", ["China", "India", "Italy", "Peru"], 0, "Successive Chinese states built and linked walls across the north of the country."),
  q("hi-r5", "history", "regular", "Independence Day in the United States marks a document adopted in…", ["1776", "1492", "1865", "1945"], 0, "The Declaration of Independence was adopted on 4 July 1776."),
  q("hi-r6", "history", "regular", "Ancient Rome's famous arena for public games is the…", ["Colosseum", "Parthenon", "Stonehenge", "Kremlin"], 0, "The Colosseum stands in Rome. The Parthenon is in Athens."),
  q("hi-r7", "history", "regular", "Mahatma Gandhi is remembered especially for leading…", ["Nonviolent movements for India's independence", "The first voyage around Africa", "Construction of the Panama Canal", "The charge at Gettysburg"], 0, "Gandhi's campaigns of nonviolent resistance helped end British rule in India."),
  q("hi-r8", "history", "regular", "The printing press with movable type in Europe is associated with…", ["Johannes Gutenberg", "Isaac Newton", "Leonardo da Vinci", "Galileo Galilei"], 0, "Gutenberg's mid-1400s press made books far cheaper and spread reading."),

  q("hi-b1", "history", "big", "The Magna Carta (1215) is significant because it…", ["Limited a king's power under written terms", "Ended the Roman Empire", "Founded the United Nations", "Abolished all taxes forever"], 0, "English barons forced King John to accept limits, a root of later constitutional ideas."),
  q("hi-b2", "history", "big", "The Silk Road was mainly…", ["A network of trade routes linking East Asia and the Mediterranean", "A single paved highway built by Rome in China", "A sea route around South America", "A wall between Europe and Africa"], 0, "Merchants moved silk, spices, ideas, and technologies across many overland paths."),
  q("hi-b3", "history", "big", "Which event began in 1789 and overthrew the French monarchy?", ["The French Revolution", "The American Civil War", "The Industrial Revolution's first factory", "The fall of Constantinople"], 0, "The revolution started with political crisis and the storming of the Bastille in 1789."),
  q("hi-b4", "history", "big", "Apartheid was a system of racial segregation enforced for decades in…", ["South Africa", "Brazil", "Canada", "Sweden"], 0, "It was dismantled in the early 1990s, and Nelson Mandela became president in 1994."),
  q("hi-b5", "history", "big", "The Renaissance began earliest and most strongly in…", ["Italian city-states", "Iceland", "Australia", "The Arctic"], 0, "From the 1300s–1400s, cities such as Florence fueled a revival of art, learning, and classical texts."),

  q("tech-r9", "tech", "regular", "Which of these is an operating system?", ["Android", "HTML", "JPEG", "USB"], 0, "Android runs phones and tablets. HTML, JPEG, and USB are a language, a photo format, and a connector."),
  q("tech-r10", "tech", "regular", "Bluetooth is mainly used to…", ["Connect devices over a short distance", "Replace a website address", "Measure rainfall", "Print newspapers"], 0, "Bluetooth links nearby devices, such as headphones and a phone."),
  q("tech-r11", "tech", "regular", "A QR code is usually scanned with…", ["A phone camera", "A thermometer", "A paper map", "A radio antenna only"], 0, "The camera reads the pattern and opens a link or shows text."),
  q("tech-r12", "tech", "regular", "Which key usually saves a document on Windows and many apps?", ["Ctrl+S", "Ctrl+Q", "Alt+1", "Shift+Esc"], 0, "Ctrl+S is the common shortcut for Save."),
  q("tech-r13", "tech", "regular", "Cloud storage means files are kept…", ["On internet servers you can reach later", "Only inside a camera lens", "On paper in a drawer", "Inside a single unplugged keyboard"], 0, "Services such as a drive account keep copies online so another device can open them."),
  q("tech-r14", "tech", "regular", "A pixel is…", ["One tiny dot in a digital picture", "A kind of password", "A weather balloon", "A film reel"], 0, "Screens build images from a grid of pixels."),

  q("nat-r9", "nature", "regular", "A caterpillar usually becomes…", ["A butterfly or moth", "A fish", "A pine tree", "A rock"], 0, "Many insects change form: egg, larva (caterpillar), pupa, then adult."),
  q("nat-r10", "nature", "regular", "Roots of a plant mostly…", ["Take in water and anchor the plant", "Make all the flowers' color by themselves", "Fly pollen to other plants", "Replace the Sun"], 0, "Roots hold the plant and absorb water and minerals from soil."),
  q("nat-r11", "nature", "regular", "Which bird cannot fly?", ["An ostrich", "A sparrow", "A swallow", "A hummingbird"], 0, "Ostriches run. The others fly."),
  q("nat-r12", "nature", "regular", "Evergreen trees often keep…", ["Leaves or needles through the winter", "No trunk at all", "Flowers only in the dark", "Gills"], 0, "Pines and many firs stay green year-round."),
  q("nat-r13", "nature", "regular", "A food chain starts with…", ["Something that makes its own food, often a plant", "Only the largest hunter", "A finished fossil", "Salt with no water"], 0, "Producers, usually plants, feed the animals further along the chain."),
  q("nat-r14", "nature", "regular", "Camouflage helps an animal…", ["Blend in and avoid being seen", "Grow taller than a tree overnight", "Breathe fire", "Live without food"], 0, "Colors and patterns that match the surroundings make an animal harder to spot."),

  q("wx-r9", "weather", "regular", "Lightning is a huge…", ["Electric spark", "Piece of ice falling slowly", "Kind of wind vane", "Cloud with no water"], 0, "Charge builds in a storm cloud and jumps as lightning. Thunder is the sound of that heated air."),
  q("wx-r10", "weather", "regular", "A rainbow needs…", ["Sunlight and water droplets", "Only snow on the ground", "A full moon and no air", "Strong earthquakes"], 0, "Droplets split sunlight into colors you see as a bow."),
  q("wx-r11", "weather", "regular", "Fog is basically…", ["A cloud touching the ground", "Dry sand in the air", "Frozen lightning", "A hole in the ozone only"], 0, "Tiny droplets hang in the air near the surface and cut visibility."),
  q("wx-r12", "weather", "regular", "A forecast is…", ["A prediction of coming weather", "A finished storm that already passed and cannot be described", "The name of a cloud type only", "A unit of wind"], 0, "Forecasters use observations and models to say what the sky is likely to do next."),
  q("wx-r13", "weather", "regular", "Hail is…", ["Balls or lumps of ice from a storm", "Warm rain", "Dust from a desert only", "Sea foam"], 0, "Strong updrafts in thunderstorms can grow ice pellets before they fall."),
  q("wx-r14", "weather", "regular", "A weather vane shows…", ["Which way the wind is blowing", "How much rain fell last year only", "The time of sunrise exactly", "Ocean saltiness"], 0, "The vane points into the wind, so you can read the direction."),

  q("fm-r9", "film", "regular", "A script is…", ["The written plan of dialogue and action", "The theater seat map", "Only the musical score", "A type of lens cloth"], 0, "Writers put scenes, action, and spoken lines in the script before shooting."),
  q("fm-r10", "film", "regular", "The director is mainly in charge of…", ["Guiding how scenes are performed and shot", "Selling popcorn", "Only printing tickets", "Building every costume alone"], 0, "The director shapes performances, camera choices, and the tone of the film."),
  q("fm-r11", "film", "regular", "A documentary usually…", ["Shows real people and events", "Must include a cartoon dragon", "Has no sound", "Is always under one minute"], 0, "Documentaries record and explain real subjects rather than a fully invented plot."),
  q("fm-r12", "film", "regular", "Credits at the end of a movie…", ["Name many of the people who worked on it", "Are the only scene with actors", "Replace the story", "List tomorrow's weather"], 0, "Cast and crew names roll after the story so their work is acknowledged."),
  q("fm-r13", "film", "regular", "Animation makes pictures seem to move by…", ["Showing many images quickly", "Freezing one photo for an hour", "Turning off the projector", "Filming only in silence"], 0, "A rapid sequence of slightly different drawings or models looks like motion."),
  q("fm-r14", "film", "regular", "A trailer is…", ["A short preview of a movie", "The truck that only carries snacks", "The final credit crawl", "A kind of microphone"], 0, "Trailers show selected moments to invite people to watch the full film."),

  q("ce-r9", "celebs", "regular", "Usain Bolt is famous for…", ["Sprinting", "Writing operas", "Deep-sea diving records", "Chess"], 0, "Bolt won Olympic gold in the 100 m and 200 m and set world records in both."),
  q("ce-r10", "celebs", "regular", "Ada Lovelace is remembered as…", ["An early writer about computing", "A modern pop producer", "A World Cup goalkeeper", "A silent-film comedian"], 0, "In the 1800s she wrote notes on Charles Babbage's Analytical Engine, including what is often called the first algorithm."),
  q("ce-r11", "celebs", "regular", "Simone Biles is best known for…", ["Gymnastics", "Sailing solo around the world", "Conducting orchestras", "Mountain cartography"], 0, "Biles is an Olympic gymnastics champion with many world titles."),
  q("ce-r12", "celebs", "regular", "The Beatles were…", ["A British rock band", "A NASA crew", "Four film editors at one studio only", "A soccer club"], 0, "John Lennon, Paul McCartney, George Harrison, and Ringo Starr recorded together in the 1960s."),
  q("ce-r13", "celebs", "regular", "Who wrote and illustrated many children's books such as The Cat in the Hat?", ["Dr. Seuss", "Roald Dahl", "Beatrix Potter", "J.K. Rowling"], 0, "Theodor Geisel published as Dr. Seuss. Dahl wrote Charlie and the Chocolate Factory. Potter wrote Peter Rabbit."),
  q("ce-r14", "celebs", "regular", "Michelle Obama is widely known as…", ["A former First Lady of the United States and an author", "An Olympic swimmer", "The inventor of the telephone", "A film projectionist"], 0, "She was First Lady from 2009 to 2017 and later published memoirs including Becoming."),

  q("sp-r9", "space", "regular", "Which planet is known for its reddish color?", ["Mars", "Neptune", "Mercury", "Venus"], 0, "Iron-rich dust makes Mars look red. Neptune is deep blue."),
  q("sp-r10", "space", "regular", "Earth takes about how long to orbit the Sun once?", ["One year", "One day", "One hour", "Ten years"], 0, "One trip around the Sun is a year. One spin is about a day."),
  q("sp-r11", "space", "regular", "The Moon gets its light from…", ["The Sun", "Its own burning core like a star", "City lights on Earth", "Lightning"], 0, "We see sunlight reflected off the Moon's surface."),
  q("sp-r12", "space", "regular", "An astronaut travels…", ["Into space", "Only under the ocean", "Along a subway", "Inside a volcano as a job title"], 0, "Astronauts train to fly and work above Earth's atmosphere."),
  q("sp-r13", "space", "regular", "A constellation is…", ["A pattern of stars as seen from Earth", "A single planet", "A type of rocket fuel", "A cloud"], 0, "People grouped stars into named patterns, such as Orion."),
  q("sp-r14", "space", "regular", "Which of these is a dwarf planet?", ["Pluto", "Jupiter", "Earth", "The Sun"], 0, "Pluto was reclassified as a dwarf planet in 2006. Jupiter and Earth are planets. The Sun is a star."),

  q("sc-r9", "science", "regular", "A magnet attracts some metals, especially…", ["Iron", "Wood", "Glass", "Paper"], 0, "Iron, nickel, and cobalt respond strongly to magnets. Wood and glass do not."),
  q("sc-r10", "science", "regular", "Freezing water turns it into…", ["Ice", "Steam only", "Salt", "Oil"], 0, "Below 0 °C at ordinary pressure, liquid water becomes solid ice."),
  q("sc-r11", "science", "regular", "The human body uses a skeleton to…", ["Support the body and protect organs", "Digest only sugar", "Make sunlight", "Replace blood with air"], 0, "Bones give shape, let muscles move you, and shield organs such as the brain and heart."),
  q("sc-r12", "science", "regular", "Which tool makes faraway things look closer?", ["A telescope", "A thermometer", "A scale", "A funnel"], 0, "Telescopes gather light so moons, planets, and stars can be seen in more detail."),
  q("sc-r13", "science", "regular", "Friction is a force that…", ["Slows sliding between surfaces", "Always makes objects weightless", "Creates new planets", "Removes all heat"], 0, "Rough contact resists motion. That is why shoes grip a floor."),
  q("sc-r14", "science", "regular", "Plants and animals are studied in the science called…", ["Biology", "Geology only", "Astronomy only", "Typography"], 0, "Biology is the study of living things. Geology studies Earth. Astronomy studies space."),

  q("ge-r9", "geo", "regular", "The capital of Japan is…", ["Tokyo", "Kyoto", "Osaka", "Seoul"], 0, "Tokyo is the capital. Seoul is the capital of South Korea."),
  q("ge-r10", "geo", "regular", "Africa is…", ["A continent", "A single city", "An ocean", "A mountain"], 0, "Africa is the second-largest continent, with many countries."),
  q("ge-r11", "geo", "regular", "The Amazon rainforest is mostly in…", ["South America", "Europe", "Antarctica", "The Arctic Ocean"], 0, "Much of the Amazon basin lies in Brazil and neighboring South American countries."),
  q("ge-r12", "geo", "regular", "An island is land…", ["Surrounded by water", "That is always a desert", "Higher than every mountain", "With no plants by definition"], 0, "Islands can be large, like Greenland, or small."),
  q("ge-r13", "geo", "regular", "The United Kingdom is in…", ["Europe", "South America", "Australia", "Antarctica"], 0, "The UK is an island country off the northwest of mainland Europe."),
  q("ge-r14", "geo", "regular", "A map's compass rose helps you find…", ["Directions such as north", "The population of a city exactly", "Tomorrow's temperature", "The age of a river"], 0, "North, south, east, and west are marked so you can orient the map."),

  q("so-r9", "sports", "regular", "In basketball, a shot made from beyond the arc is often worth…", ["3 points", "1 point", "5 points", "10 points"], 0, "Baskets inside the arc are usually worth 2. Free throws are worth 1."),
  q("so-r10", "sports", "regular", "A soccer match is played with…", ["A round ball", "An oval puck only", "Two bats", "A net on a stick"], 0, "Players may not use their hands, except the goalkeeper inside the penalty area."),
  q("so-r11", "sports", "regular", "The Olympic Games bring together athletes from…", ["Many countries", "Only one city, with no visitors", "Only one school", "Only winter sports, never summer"], 0, "Summer and Winter Games are held in different years and include athletes from around the world."),
  q("so-r12", "sports", "regular", "A referee's job is to…", ["Enforce the rules during play", "Score all the goals for one team", "Coach both sides at once", "Sell tickets"], 0, "Officials watch the action and decide fouls, scores, and restarts."),
  q("so-r13", "sports", "regular", "Ice hockey is played…", ["On ice, with sticks and a puck", "In a swimming pool", "On a clay court with a racket only", "Without any equipment"], 0, "Skaters try to send the puck into the other team's net."),
  q("so-r14", "sports", "regular", "A finish line marks…", ["The end of a race", "The start of a timeout only", "The center circle", "A referee's whistle"], 0, "The first racer to reach it, under the rules, wins."),

  q("hi-r9", "history", "regular", "Ancient Athens is in what is now…", ["Greece", "Mexico", "Kenya", "Canada"], 0, "Athens was a leading city of ancient Greece and is Greece's capital today."),
  q("hi-r10", "history", "regular", "The Titanic was…", ["A ship that sank in 1912", "A pyramid", "An early airplane", "A castle in Spain"], 0, "The ocean liner hit an iceberg on its first voyage and sank in the North Atlantic."),
  q("hi-r11", "history", "regular", "Rosa Parks is remembered for…", ["Refusing to give up her seat on a segregated bus", "Painting the Sistine Chapel", "Sailing with Columbus", "Building the Eiffel Tower"], 0, "Her 1955 arrest in Montgomery helped start a major boycott in the U.S. civil rights movement."),
  q("hi-r12", "history", "regular", "The pyramids of ancient Egypt were built mainly as…", ["Tombs", "Lighthouses", "Schools", "Markets"], 0, "Kings were buried in pyramid tombs with goods for the afterlife, as Egyptians understood it."),
  q("hi-r13", "history", "regular", "World War I ended in…", ["1918", "1776", "1945", "1492"], 0, "The armistice was signed on 11 November 1918. 1945 ended World War II."),
  q("hi-r14", "history", "regular", "The Statue of Liberty was a gift to the United States from…", ["France", "Japan", "Brazil", "Egypt"], 0, "France gave the statue, dedicated in 1886 in New York Harbor."),
];

function q(
  id: string,
  category: Question["category"],
  difficulty: Question["difficulty"],
  prompt: string,
  choices: [string, string, string, string],
  answer: 0 | 1 | 2 | 3,
  explain: string,
): Question {
  return { id, category, difficulty, prompt, choices, answer, explain };
}
