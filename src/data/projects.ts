// the projects, oldest first: that's also the order of the stops on the trail map, from the trailhead
// up to the summit. the newest three are the "latest" stops: bigger cards laid out as mini case studies
// (problem, what i built, one key decision, result). the older ones are compact cards that open up for
// the details. the id doubles as a link: adibeldada.com/#catan jumps straight to that stop

export interface Project {
	id: string;
	name: string;
	tagline: string;
	context: string;
	when: string;
	// two colors used for the project's accents (the first one is also its pin on the map)
	icon: [string, string];
	// one line of results, with numbers where there are some. every card shows it
	result: string;
	// the latest stops' mini case study, one sentence each: the problem, what i built, one key decision
	problem?: string;
	built?: string;
	decision?: string;
	// the longer description. older stops show it when you open the card
	about?: string;
	// "read more": how it works under the hood, a few short sections, written the way i'd explain it to
	// another developer
	howItWorks?: { title: string; text: string[] }[];
	// the "what i did" bullets. on the latest stops keep it to 4 short ones (under ~25 words each)
	mine: string[];
	stack: string[];
	// who i built it with. leave it out for a solo project (the card says "solo project")
	team?: string;
	award?: string;
	// optional, for a win: a short label like '1st place'. the project then gets a gold trophy: a
	// ribbon on its card, a badge on its featured card and a trophy on its map label
	win?: string;
	// optional: scribbled next to the name, like 'in progress'
	status?: string;
	// optional, for in-progress projects: what's planned next (shown as "next up: ..." under the bullets)
	next?: string;
	// optional: one short line of proof for its card in the featured row at the top
	highlight?: string;
	// optional: small print at the bottom of the card (like a data licence)
	note?: string;
	// the links on the card: the code, and a live version people can try (leave demo out if there isn't one)
	github: string;
	demo?: string;
	// where its stop sits on the map. x goes from -6 (left) to 6 (right), z from -4 (the back,
	// up on the mountain) to 4 (the front, by the water). easiest way to pick a spot: open
	// localhost:4321/?debug and click the map, it copies the numbers for you.
	// via (optional): extra [x, z] points the trail curves through on its way to this stop
	map: { x: number; z: number; via?: [number, number][] };
	// what shows in the card's media slot, the first of these that exists: a short looping video in
	// /public (like '/projects/myapp.mp4'), a screenshot in /public (like '/projects/myapp.png'), or
	// the project's live demo from src/components/demos. a file that isn't there yet is just skipped
	video?: string;
	image?: string;
}

export const projects: Project[] = [
	{
		id: 'bridgeaid',
		map: { x: -2.7, z: 1.25, via: [[-4.0, 1.7], [-3.3, 1.38]] },
		name: 'BridgeAid',
		tagline: 'Report, verify and respond to emergencies, all in one place.',
		context: 'McMaster Engineering Competition',
		when: 'Nov 2025',
		icon: ['#2563EB', '#4FB0FF'],
		award: '4th place, programming',
		result: '4th place, MEC 2025 programming · an emergency only shows on the map once 3 people report it nearby',
		about:
			"A website to help Hamilton and McMaster during emergencies like wildfires, floods and storms. In a crisis, information is scattered and a lot of it is wrong, so we put it all in one place: guides on how to prepare (with a quiz to test yourself), a live map of emergencies people report, a way to ask for food, shelter, medical help or supplies (with how urgent it is and how many people are in the household), volunteer sign-ups, and a page that tracks recovery. Behind the scenes, reports close together merge into one, the same person can't report the same thing nearby again for 10 minutes, typed addresses become spots on the map (OpenStreetMap's Nominatim), Gemini double-checks emergencies from the last 24 hours, and accounts use JWT logins with hashed passwords.",
		mine: [
			'I built the website people use (React, Vite and Tailwind): the pages for preparing, reporting, asking for aid, volunteering and recovery.',
			'I built the live map (Leaflet + OpenStreetMap). It only shows emergencies that pass the check: 3 different people reporting the same kind within 200 m of each other.',
		],
		howItWorks: [
			{
				title: "How it works",
				text: [
					"The frontend is React (Vite + Tailwind) talking to a Flask REST API with JWT auth. When someone reports an emergency by address, the backend turns it into coordinates with OpenStreetMap's Nominatim, then looks for other reports of the same kind within 200 m (haversine distance). Once 3 different people have reported it, it becomes a confirmed incident and shows up on the Leaflet map.",
				],
			},
		],
		stack: ['React', 'Vite', 'Tailwind', 'Leaflet', 'Flask', 'JWT', 'Gemini'],
		team: 'my team at the McMaster Engineering Competition',
		github: 'https://github.com/adibeldada/BridgeAid-Project',
	},
	{
		id: 'anattack',
		map: { x: -0.75, z: 0.78, via: [[-2.0, 1.22], [-1.4, 1.05]] },
		name: 'Anattack',
		tagline: 'Studying anatomy, but make it a game. In C.',
		context: 'SFWRENG 2XC3',
		when: 'Nov – Dec 2025',
		icon: ['#6446DB', '#A488FF'],
		result: 'Flashcards, quizzes and a class leaderboard in C · checked end to end by a Bash test script',
		about:
			"Anatomy is mostly memorizing, so we turned studying into a bit of a game: flashcards that keep bringing back the ones you get wrong, multiple-choice quizzes, a class schedule, and a leaderboard for your class. It runs in the terminal, it's written in C, and it saves everything to files so your progress is still there next time.",
		mine: [
			'I set up how the project was organized and wrote the login, sign-up, account removal and leaderboard parts in C, then connected the flashcards to the main menu.',
			"I kept it from crashing on bad input: scores live in lists that grow as needed (realloc) and get saved to a file, and every text input has a limit so long input can't overflow memory.",
			'I made it easier to use: every part has a --help option, menu choices work in upper or lower case, and all memory is freed when the app closes.',
			"I wrote the test script (Bash) that runs through login, the leaderboard, quizzes and flashcards and counts how many checks fail, resetting a test user between checks so one test can't affect another.",
		],
		howItWorks: [
			{
				title: "How it works",
				text: [
					"It's a C terminal app split into modules (login, flashcards, quizzes, schedule and leaderboard), each with its own .c and .h file, all built together with Make. Everything is stored in plain text files. The leaderboard, for example, is one \"user class points\" line per person, read into a dynamic array that grows with realloc.",
				],
			},
		],
		stack: ['C', 'Make', 'Bash', 'GitHub Actions'],
		team: 'my 2XC3 group',
		github: 'https://github.com/adibeldada/Anattack-Project',
	},
	{
		id: 'catan',
		map: { x: 1.85, z: 0.2, via: [[0.4, 0.66], [1.2, 0.52]] },
		name: 'Catan Simulator',
		tagline: 'The board game Catan, rebuilt in Java around design patterns.',
		context: 'SFWRENG 2AA4',
		when: 'Jan – Mar 2026',
		icon: ['#E39B2D', '#F5CF63'],
		result: '40 JUnit tests in CI · undo and redo for every human move · new features added with design patterns, not rewrites',
		about:
			'Catan as a Java program for our software design course, with human and computer players, undo and redo, the robber, and a Python window that draws the board as the game is played. What mattered most was clean design: the course added new requirements every few weeks, and we added each one with a design pattern instead of rewriting the code.',
		mine: [
			"I made undo and redo work with the Command pattern (two stacks of moves, so any human move can be undone and redone), and built the computer player's turn with Template Method and its move scoring with Visitor.",
			"I connected the game to the Python board viewer: exported the board as JSON, added the viewer's modes, and mapped out which corners of the board connect.",
			'I wrote the parser that reads what players type (roll, go, list and building, using regex), added the robber, and made each player human or computer from a config file.',
			'I set up 40 automated tests (JUnit, including edge cases) and code-quality checks (SonarQube) that run on GitHub Actions, and fixed what they flagged, like replacing print statements with proper logging.',
		],
		howItWorks: [
			{
				title: "How it works",
				text: [
					"Every move (a road, a settlement, a city or passing) is a Command with an execute and an undo, and two stacks keep the history for undo and redo. The AI player extends an abstract rule-based player (Template Method), and a Visitor gives each possible move a value so the AI can pick the best one. The board gets exported as JSON for a Python visualizer that draws it.",
				],
			},
		],
		stack: ['Java', 'Maven', 'JUnit', 'SonarQube', 'GitHub Actions'],
		team: 'Youssef Elshafei, Youssef Khafagy and Riken Allen',
		github: 'https://github.com/adibeldada/Catan-Simulator',
	},
	{
		id: 'triageflow',
		map: { x: 3.4, z: -1.0, via: [[2.55, 0.08], [2.9, -0.3], [2.65, -0.62]] },
		name: 'TriageFlow',
		tagline: 'Hospital intake where you only have to tell your story once.',
		context: 'Mac-A-Thon',
		when: 'Feb 2026',
		icon: ['#FF5F6D', '#FF9A6B'],
		result: 'Built at Mac-A-Thon · a check-in made to take under 2 minutes · the AI suggests, staff always decide',
		about:
			'In the ER, staff lose time asking every patient the same questions while the waiting room fills up. With TriageFlow, patients fill in a short guided check-in on their phone (made to take under 2 minutes), and AI turns it into a summary with a suggested urgency and anything worrying. Staff see one live list sorted by urgency and arrival time, read the full answers, change the urgency, add notes and mark people ready, while patients can see their status and estimated wait. The AI only suggests. Staff always make the call.',
		mine: [
			'I built the backend: the Next.js API and the PostgreSQL database behind it, which stores each check-in and its chat (deleting one deletes both), with the database running in Docker.',
			"I put it online with Vercel and made the staff list load fresh data every time, so it always shows who's waiting right now (most urgent first, then who came first).",
			"I made the database set itself up: the check-in chat and the staff list create the tables if they're missing, so a brand-new database works on the very first visit.",
		],
		howItWorks: [
			{
				title: "How it works",
				text: [
					"It's a Next.js app. The patient check-in is a chat that goes through the Next.js API routes to an AI model, and the conversation and the final summary are saved in PostgreSQL. The staff dashboard reads every session that isn't finalized yet, sorted by urgency and then arrival time, and that route renders on every request on Vercel, so the list is always live.",
				],
			},
		],
		stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Docker', 'Vercel', 'Llama 3.3 via Groq'],
		team: 'my team at Mac-A-Thon',
		github: 'https://github.com/adibeldada/TriageFlow',
		image: '/projects/triageflow.png',
	},
	{
		id: 'nova',
		map: { x: 2.0, z: -1.95, via: [[3.15, -1.62]] },
		name: 'NOVA',
		tagline: 'An AI assistant for astronauts that works with no internet. It gives advice, the crew decides.',
		context: 'McMaster Engineering Competition',
		when: 'Nov 2026',
		icon: ['#2B3990', '#8EA2FF'],
		award: '1st place, programming',
		win: '1st place',
		highlight: '1st place, MEC 2026 programming · runs fully offline on one laptop',
		problem: "On a long space mission there's no internet, and help from Earth is slow when something goes wrong.",
		built:
			'An AI copilot that runs fully offline on one laptop: it watches 6 ship sensors, raises alerts, and answers spoken questions from NASA manuals with the page cited.',
		decision: "Alerts come from simple threshold rules in the code, never from the AI, so a warning can't be made up and the AI can only advise.",
		result: '1st place, MEC 2026 programming · 6 sensors checked every second · no internet needed',
		mine: [
			'I built a RAG pipeline: BM25 search finds the best NASA manual sections, and a local Llama 3.1 model answers only from them.',
			'When nothing in the manuals matches well enough, it says so instead of guessing, and every answer shows the page it used.',
			'It\'s read-only: asked to do something, it says it can\'t, and labels all advice "Suggested - crew decides".',
			'Voice works offline too: Whisper turns speech into text, answers are read aloud, and "Hey Nova" starts a question hands-free.',
		],
		howItWorks: [
			{
				title: "Answering from the manuals",
				text: [
					"When NOVA starts, it reads every PDF in the manuals folder with pypdf and cuts each page into chunks of about 150 words, keeping track of the file and page for each one. The chunks go into a BM25 index.",
					"BM25 only matches exact words, so for a typed question I first ask the local model for 5 search keywords, then search with the question plus those keywords and take the top 3 chunks.",
				],
			},
			{
				title: "Not making things up",
				text: [
					"If the best chunk scores under 2.0, NOVA says \"I can't find that in the loaded manuals\" and never asks the model. Otherwise Llama 3.1 8B (running locally through Ollama at temperature 0) gets a strict set of rules, the live ship status and the 3 excerpts, and has to cite them like [file p.N]. The exact excerpts show under every answer, so you can check it yourself.",
				],
			},
			{
				title: "Ship status and alerts",
				text: [
					"Six simulated sensors update once a second inside a Streamlit fragment, so the chat doesn't reload. Each reading wobbles a bit and gets pulled back toward normal, the battery slowly drains, and the demo button makes CO2 climb about 60 ppm a second.",
					"CAUTION and WARNING are plain threshold checks in Python. The model only reads the levels, it never decides them. When something's not OK, those sensors get added to the search, so the right manual pages come up and \"what should I do?\" still gets an answer.",
				],
			},
			{
				title: "Voice, fully offline",
				text: [
					"Speech-to-text is faster-whisper (the base model, on the CPU) and the voice is pyttsx3, running in a background thread so the page doesn't freeze. A separate mic thread reads the mic in 0.1-second chunks. It waits for \"Hey Nova\" (plus close mishearings like \"hey noah\"), records until 2 seconds of quiet, and while NOVA is talking it listens for \"stop\".",
					"On laptop speakers the mic hears NOVA too, so it ignores any stop word NOVA is saying herself.",
				],
			},
		],
		stack: ['Python', 'Streamlit', 'Ollama (Llama 3.1 8B)', 'BM25', 'pypdf', 'faster-whisper', 'pyttsx3', 'sounddevice'],
		note: "The sensors are simulated and the alert limits are demo numbers, not NASA's. The manuals are NASA technical briefs.",
		github: 'https://github.com/adibeldada/NOVA-Navigation-Onboard-Vitals-Advisor',
		video: '/projects/nova-demo.mp4',
	},
	{
		id: 'keytrace',
		map: { x: 0.0, z: -1.95, via: [[1.0, -2.08]] },
		name: 'KeyTrace',
		tagline: 'Coding interview practice you can rewind.',
		context: 'Personal project',
		when: 'Sep 2026 – now',
		status: 'in progress',
		icon: ['#14B8A6', '#5EEAD4'],
		highlight: 'Code together, then replay every keystroke · 22 tests in CI',
		problem: 'My friends were getting tired of grinding LeetCode alone and kept slacking off.',
		built:
			'A web app where you write code together in the browser in real time, then replay every keystroke after, like soccer players rewatching a game to see where they messed up.',
		decision:
			'Untrusted code runs in a fresh Docker container every time, with no network, CPU and memory limits, a read-only filesystem, a non-root user and a 5-second timeout.',
		result:
			'22 automated tests in CI (12 unit, 5 integration on real PostgreSQL, 4 sandbox on real Docker, 1 startup) · database queries per keystroke halved, 4 to 2, by profiling the SQL',
		mine: [
			'Every keystroke streams to the whole room over Spring Boot WebSockets, with live cursors so you can see where everyone is typing.',
			'Every edit is saved with its time in PostgreSQL, and the replay player jumps to any moment with a binary search.',
			'Rooms come in solo, interview and group modes, and sessions survive a server restart.',
			'Only the host can end a session: the server checks a secret host token and turns anyone else away (HTTP 403).',
		],
		next: 'A practice-problem panel, accounts, interview roles and a timer, Playwright end-to-end tests, then AWS.',
		howItWorks: [
			{
				title: "Live editing",
				text: [
					"The backend is Spring Boot with a WebSocket handler. Everyone in a room keeps a WebSocket open, and every message is JSON with a type field. When you type, your code goes to the server, which saves it and sends it to everyone else in the room. Cursor positions go through the same socket but skip the database, the server just forwards them.",
					"If you join late, you get the current code right away. If something's wrong when you connect, the server closes the socket with its own close code: 4004 if the room doesn't exist, 4003 if it's full, and 4000 if the session already ended.",
				],
			},
			{
				title: "Replay",
				text: [
					"Every edit is saved in PostgreSQL as a snapshot of the code with a timestamp. The replay player loads them all, and when you drag the timeline it does a binary search over the timestamps to find the right snapshot for that moment.",
					"Rooms and their snapshots are stored with Spring Data JPA and loaded back when the server starts, so a restart doesn't lose anything.",
				],
			},
			{
				title: "Cutting the database work per keystroke",
				text: [
					"When I profiled the SQL, each keystroke was running 4 queries: one to insert the snapshot, and three more just to load the room, change its latest code and save it back. I replaced that with one direct UPDATE on the room's latest code and put both writes in a transaction, so now it's 2 queries per keystroke.",
				],
			},
			{
				title: "Running code safely",
				text: [
					"When someone hits run, the server starts a fresh Docker container (python:3.12-alpine) with no network, 128 MB of memory, half a CPU, at most 64 processes, a read-only filesystem and a non-root user. If it's still running after 5 seconds, the server kills the container and keeps whatever output it had so far. The output goes to everyone in the room.",
				],
			},
			{
				title: "Rooms and hosts",
				text: [
					"Rooms are solo (1 person), interview (2) or group (up to 10). Whoever creates the room gets a secret host token, and the server checks it before ending a session, so anyone else trying gets a 403.",
				],
			},
			{
				title: "Tests",
				text: [
					"22 tests run on GitHub Actions on every push: 12 unit tests (JUnit and Mockito), 5 integration tests against a real PostgreSQL that Testcontainers starts up, 4 sandbox tests that run real Docker containers, and 1 that checks the app starts.",
				],
			},
		],
		stack: [
			'Java 17',
			'Spring Boot',
			'WebSockets',
			'PostgreSQL',
			'React',
			'TypeScript',
			'Monaco Editor',
			'Docker',
			'JUnit',
			'Mockito',
			'Testcontainers',
			'GitHub Actions',
		],
		github: 'https://github.com/adibeldada/KeyTrace',
		video: '/projects/keytrace-replay.mp4',
	},
	{
		id: 'routescore',
		map: { x: -2.0, z: -2.05 },
		name: 'RouteScore',
		tagline: "Tracks how reliable Hamilton's HSR buses really are.",
		context: 'Personal project',
		when: 'Sep 2026 – now',
		status: 'in progress',
		icon: ['#C13584', '#F28CCB'],
		highlight: '7.6M+ bus arrivals analyzed · only 77.4% on time',
		problem: 'My friends kept getting to class late because the bus never showed up on time, and I wanted to see how bad it actually was.',
		built:
			"A public tool that saves the City of Hamilton's live bus data, checks every arrival against the schedule using the city's own on-time rule (at most 2 minutes early or 5 late), and shows the results on a live dashboard.",
		decision:
			'Writing every bus every minute would have meant about 20,000 database writes a minute; batching hourly keeps it to a few dollars a month.',
		result: '7.6M+ arrivals analyzed · only 77.4% on time · routes range from 71% to 88% on time',
		mine: [
			"A Python Lambda saves the city's live bus feed to S3 each minute, and a second one matches each bus to its schedule hourly.",
			"I caught placeholder records in the city's data that made buses look more on time, filtered them out, and rebuilt the full history.",
			'Each hourly run boils about 10,000 arrivals into about 2,300 running totals in DynamoDB, so the database stays small and cheap.',
			'A read-only REST API (limited to 10 requests a second) feeds a dashboard with hour-by-hour charts and search over all 2,353 stops.',
		],
		next: "Trends month by month (like fall vs. winter rush hour), then automated tests (pytest, moto) on GitHub Actions, spotting buses that never showed up, email alerts when your bus is running late, and a queue between collecting and processing so one breaking doesn't break the other.",
		howItWorks: [
			{
				title: "Three Lambdas, three jobs",
				text: [
					"RouteScore runs on three AWS Lambda functions. The first one runs every minute (an EventBridge rule kicks it off), downloads Hamilton's live bus feed, gzips it and drops it in an S3 bucket under raw/, with the time in the file name. The feed is GTFS-Realtime, which is protobuf, not JSON. The city doesn't keep any history of it, so this is how I build my own.",
					"The second one runs at 5 past every hour. It pulls the ~60 snapshots from the hour before, works out every arrival, saves them back to S3 as one gzipped JSON Lines file for that hour, and adds the counts to DynamoDB. The third one is the API behind the dashboard.",
				],
			},
			{
				title: "How I know when a bus actually showed up",
				text: [
					"The feed only has predictions for stops a bus hasn't reached yet. So I go through the hour's snapshots from oldest to newest and keep the latest prediction for every trip and stop. Once a stop drops out of the feed, the bus has passed it, and that last prediction is when it got there.",
					"Then I compare it to the schedule using the city's own rule: more than 2 minutes early is early, more than 5 minutes late is late, and anything in between is on time.",
				],
			},
			{
				title: "Keeping the database small",
				text: [
					"My first idea was to write every bus to DynamoDB every minute, which works out to about 20,000 writes a minute. Instead, the hourly job adds everything up first. Each arrival counts toward 4 rows: the route overall, the route at that hour, the stop overall, and the route on that day. That turns about 10,000 arrivals into about 2,300 rows, and each row gets bumped with DynamoDB's atomic ADD.",
					"I only store counts (early, on time, late and total) and work out the percentage when someone asks for it, because counts add up correctly over time and percentages don't.",
				],
			},
			{
				title: "The API and the dashboard",
				text: [
					"The third Lambda sits behind API Gateway and can only read the table. It has routes for the whole city (/home), the leaderboard, a route hour by hour (/routes/<id>), a route on one day (/routes/<id>/days/<date>) and a stop (/stops/<id>). The route, day and stop lookups are one DynamoDB query each, because I designed the keys around them. It's throttled to 10 requests a second, with bursts of 20.",
					"The dashboard is plain HTML and JavaScript with Chart.js. It sits in a private S3 bucket behind CloudFront, with HTTPS on routescore.adibeldada.com.",
				],
			},
			{
				title: "Everything is code",
				text: [
					"The buckets, the table, the three Lambdas, their schedules, the API and CloudFront are all defined in AWS CDK with Python, so one cdk deploy sets it all up, and each Lambda only gets the permissions it needs. Raw snapshots get deleted after 90 days, but the hourly arrival files are kept forever, so I can always rebuild the totals from scratch. That's what my backfill script does.",
				],
			},
		],
		stack: ['Python', 'AWS Lambda', 'EventBridge', 'S3', 'DynamoDB', 'API Gateway', 'CloudFront', 'AWS CDK', 'JavaScript', 'Chart.js'],
		note: 'Contains information licensed under the Open Government Licence – City of Hamilton. Not affiliated with the City of Hamilton or HSR.',
		github: 'https://github.com/adibeldada/RouteScore',
		demo: 'https://routescore.adibeldada.com',
	},
];

// the featured row under the intro: a card for each of these, linking to its stop (by id, in this order)
export const featured = ['routescore', 'keytrace', 'nova'];

// how many of the newest stops count as "latest" (bigger case-study cards, a "latest" label)
export const LATEST = 3;

export function getProject(id: string): Project {
	const p = projects.find((p) => p.id === id);
	if (!p) throw new Error(`no project with id "${id}"`);
	return p;
}
