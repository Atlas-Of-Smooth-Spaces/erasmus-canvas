
let xmin = 2800
let ymin = 3600
let videoWidth = 600
let videoHeight = 400

let nullspacexMin = 200
let nullspaceyMin = 450
let nullspaceWidth = 1000
let nullspaceHeight = 600
let nullspacexGap = 40
let nullspaceyGap = 10

let literaturexMin = 5300
let literatureyMin = 450
let literaturexGap = 50
let literatureyGap = 130
let literatureWidth = 750
let literatureHeight = 900

let processxMin = 4900
let processyMin = 4950
let processxGap = 50
let processyGap = 50
let processWidth = 1050
let processHeight = 600
let processOffsetX = 210
let processOffsetY = 120

export let positions = [
    {
        "preProduction": false,
        "type": "iframe", // Vienna Declaration
        "id": "ViennaDeclarationPdf",
        "url": "./erasmus/ArticlesTheorie/Vienna-Declaration-on-AR_corrected-version_24-June-20-1.pdf",
        "width": literatureWidth,
        "height": literatureHeight,
        "x": literaturexMin + 0 * literatureWidth + 0 * literaturexGap,
        "y": literatureyMin + 0 * literatureHeight + 0 * literatureyGap
    },

    {
        "preProduction": false,
        "type": "iframe", // ReframingSpace
        "id": "ReframingSpace",
        "url": "./erasmus/ArticlesTheorie/ArticleEtudesDEspaceFromLeRythme2023.pdf",
        "width": literatureWidth,
        "height": literatureHeight,
        "x": literaturexMin + 1 * literatureWidth + 1 * literaturexGap,
        "y": literatureyMin + 0 * literatureHeight + 0 * literatureyGap
    },
    {
        "preProduction": false,
        "type": "iframe", // ArtistAsResearcher
        "id": "ArtistAsResearcher",
        "url": "./erasmus/ArticlesTheorie/Art, Research, Empowernment - Onthe Artist as Researcher.pdf",
        "width": literatureWidth,
        "height": literatureHeight,
        "x": literaturexMin + 2 * literatureWidth + 2 * literaturexGap,
        "y": literatureyMin + 0 * literatureHeight + 0 * literatureyGap
    },
    {
        "preProduction": false,
        "type": "iframe", // DialecticAttempts
        "id": "DialecticAttempts",
        "url": "./erasmus/ArticlesTheorie/Article Horstmeyer _ Pilgrim_Le Rythme 2023_final.pdf",
        "width": literatureWidth,
        "height": literatureHeight,
        "x": literaturexMin + 1 * literatureWidth + 1 * literaturexGap,
        "y": literatureyMin + 1 * literatureHeight + 1 * literatureyGap
    },
    {
        "preProduction": false,
        "type": "iframe", // Kurtag
        "id": "WhatsWrongViennaDeclarationPdf",
        "url": "./erasmus/ArticlesTheorie/What Is Wrong with the Vienna Declaration on ArtisticResearch_.pdf",
        "width": literatureWidth,
        "height": literatureHeight,
        "x": literaturexMin + 2 * literatureWidth + 2 * literaturexGap,
        "y": literatureyMin + 1 * literatureHeight + 1 * literatureyGap
    },
    {
        "preProduction": false,
        "type": "iframe", // Kurtag
        "id": "ArtisticResearchTalk",
        "url": "./erasmus/ArticlesTheorie/LectureonEurhythmicsinthefieldofArtisticResearch.pdf",
        "width": 1 * literatureWidth,
        "height": 2 * literatureHeight + 1 * literatureyGap,
        "x": literaturexMin + 3 * literatureWidth + 3 * literaturexGap,
        "y": literatureyMin + 0 * literatureHeight + 0 * literatureyGap
    },
    {
        "preProduction": false,
        "type": "iframe",
        "id": "RehearsingMaster11",
        "url": "https://www.youtube.com/embed/dQnYKieCzOE",
        "poster":"erasmus/Rehearsing_Master_1.1.png",
        "width": processWidth,
        "height": processHeight,
        "x": processxMin + 0 * processWidth + 0 * processxGap,
        "y": processyMin + 0 * processHeight + 0 * processyGap
    },
    {
        "preProduction": false,
        "type": "iframe",
        "id": "RehearsingMaster2",
        "url": "https://www.youtube.com/embed/LcGOvlErvCk",
        "poster":"erasmus/Rehearsing_Master_2.png",
        "width": processWidth,
        "height": processHeight,
        "x": processxMin + 1 * processWidth + 1 * processxGap,
        "y": processyMin + 0 * processHeight + 0 * processyGap
    },
    {
        "preProduction": false,
        "type": "iframe",
        "id": "PerformerRhapsody",
        "url": "https://www.youtube.com/embed/mU7hNY818ZY",
        "poster":"erasmus/Rhapsody for 15 performers_mobiles.png",
        "width": processWidth,
        "height": processHeight,
        "x": processxMin + 0 * processWidth + 0 * processxGap,
        "y": processyMin + 1 * processHeight + 1 * processyGap
    },
    {
        "preProduction": false,
        "type": "iframe",
        "id": "LTT_chair",
        "url": "https://www.youtube.com/embed/l9ZLXCfzcuA",
        "poster": "erasmus/VideosLTTExercises/ltt_chair_02.png",
        "width": processWidth,
        "height": processHeight,
        "x": processxMin + 1 * processWidth + 1 * processxGap + processOffsetX ,
        "y": processyMin + 1 * processHeight + 1 * processyGap + processOffsetY
    },
    {
        "preProduction": false,
        "type": "iframe",
        "id": "LTT_circle",
        "url": "https://www.youtube.com/embed/K2TzrXfqD_c",
        "poster": "erasmus/VideosLTTExercises/ltt_circle_02.png",
        "width": processWidth,
        "height": processHeight,
        "x": processxMin + 2 * processWidth + 2 * processxGap + processOffsetX ,
        "y": processyMin + 1 * processHeight + 1 * processyGap + processOffsetY
    },
    {
        "preProduction": false,
        "type": "iframe",
        "id": "LTT_restrictions",
        "url": "https://www.youtube.com/embed/DzQ0iAX0CCI",
        "poster": "erasmus/VideosLTTExercises/ltt_restrictions_02.png",
        "width": processWidth,
        "height": processHeight,
        "x": processxMin + 1 * processWidth + 1 * processxGap + processOffsetX ,
        "y": processyMin + 2 * processHeight + 2 * processyGap + processOffsetY
    },
    {
        "preProduction": false,
        "type": "iframe",
        "id": "LTT_scores",
        "url": "https://www.youtube.com/embed/aaR1lYgYnt0",
        "poster": "erasmus/VideosLTTExercises/ltt_score_02.png",
        "width": processWidth,
        "height": processHeight,
        "x": processxMin + 2 * processWidth + 2 * processxGap + processOffsetX ,
        "y": processyMin + 2 * processHeight + 2 * processyGap + processOffsetY
    },
    {
        "preProduction": false,
        "type": "iframe", // Kurtag
        "id": "Kurtag",
        "url": "https://www.youtube.com/embed/3SyZjT1VOfc",
        "width": nullspaceWidth,
        "height": nullspaceHeight,
        "x": nullspacexMin + nullspaceWidth + nullspacexGap,
        "y": nullspaceyMin
    },
    {
        "preProduction": false,
        "type": "iframe",
        "id": "DoublePendulum",
        "url": "https://www.youtube.com/embed/U39RMUzCjiU",
        "width": nullspaceWidth,
        "height": nullspaceHeight,
        "x": nullspacexMin + 2 * nullspaceWidth + 2 * nullspacexGap,
        "y": nullspaceyMin
    },
    {
        "preProduction": false,
        "type": "iframe",
        "id": "Nullspace_4",
        "url": "https://www.youtube.com/embed/M2PCKB5n3a4",
        "poster": "erasmus/VideosNullspaceSketches/Nullspace double pendulum 4.png",
        "width": nullspaceWidth,
        "height": nullspaceHeight,
        "x": nullspacexMin,
        "y": nullspaceyMin + nullspaceHeight + nullspaceyGap
    },
    {
        "preProduction": false,
        "type": "iframe",
        "id": "Nullspace_5",
        "url": "https://www.youtube.com/embed/7Au7LjSU_jQ",
        "poster": "erasmus/VideosNullspaceSketches/Nullspace double pendulum 5.png",
        "width": nullspaceWidth,
        "height": nullspaceHeight,
        "x": nullspacexMin + nullspaceWidth + nullspacexGap,
        "y": nullspaceyMin + nullspaceHeight + nullspaceyGap
    },
    {
        "preProduction": false,
        "type": "iframe",
        "id": "Nullspace_6",
        "url": "https://www.youtube.com/embed/hpFYkMvqHmI",
        "poster": "erasmus/VideosNullspaceSketches/Nullspace double pendulum 6.png",
        "width": nullspaceWidth,
        "height": nullspaceHeight,
        "x": nullspacexMin + 2 * nullspaceWidth + 2 * nullspacexGap,
        "y": nullspaceyMin + nullspaceHeight + nullspaceyGap
    },
    {
        "preProduction": false,
        "type": "iframe",
        "id": "Nullspace_7",
        "url": "https://www.youtube.com/embed/IXJJFH20K0E",
        "poster": "erasmus/VideosNullspaceSketches/Nullspace double pendulum 7.png",
        "width": nullspaceWidth,
        "height": nullspaceHeight,
        "x": nullspacexMin + 0 * nullspaceWidth + 0 * nullspacexGap,
        "y": nullspaceyMin + 2 * nullspaceHeight + 2 * nullspaceyGap
    },
    {
        "preProduction": false,
        "type": "iframe",
        "id": "Nullspace_8",
        "url": "https://www.youtube.com/embed/idYfUJkuyzA",
        "poster": "erasmus/VideosNullspaceSketches/Nullspace double pendulum 8.png",
        "width": nullspaceWidth,
        "height": nullspaceHeight,
        "x": nullspacexMin + 1 * nullspaceWidth + 1 * nullspacexGap,
        "y": nullspaceyMin + 2 * nullspaceHeight + 2 * nullspaceyGap
    },
    {
        "preProduction": false,
        "type": "text",
        "id": "taskText",
        "url": "taskText",
        "width": nullspaceWidth,
        "height": nullspaceHeight,
        "x": nullspacexMin + 1 * nullspaceWidth + 1 * nullspacexGap,
        "y": nullspaceyMin + 2 * nullspaceHeight + 2 * nullspaceyGap
    },
    {
        "preProduction": false,
        "type": "iframe",
        "id": "Nullspace_3",
        "url": "https://www.youtube.com/embed/8aEWT4DUr8k",
        "poster": "erasmus/VideosNullspaceSketches/Nullspace double pendulum 3.png",
        "width": nullspaceWidth,
        "height": nullspaceHeight,
        "x": nullspacexMin + 2 * nullspaceWidth + 2 * nullspacexGap,
        "y": nullspaceyMin + 2 * nullspaceHeight + 2 * nullspaceyGap
    },
    {
        "preProduction": false,
        "type": "iframe",
        "id": "Nullspace_1",
        "url": "https://www.youtube.com/embed/ZksPRzlHhjE",
        "poster": "erasmus/VideosNullspaceSketches/Nullspace double pendulum 1.png",
        "width": nullspaceWidth,
        "height": nullspaceHeight,
        "x": nullspacexMin + 0 * nullspaceWidth + 0 * nullspacexGap,
        "y": nullspaceyMin + 3 * nullspaceHeight + 3 * nullspaceyGap
    },
    {
        "preProduction": false,
        "type": "iframe",
        "id": "Nullspace_2",
        "url": "https://www.youtube.com/embed/yLs_uOzkLnM",
        "poster": "erasmus/VideosNullspaceSketches/Nullspace double pendulum 2.png",
        "width": nullspaceWidth,
        "height": nullspaceHeight,
        "x": nullspacexMin + 1 * nullspaceWidth + 1 * nullspacexGap,
        "y": nullspaceyMin + 3 * nullspaceHeight + 3 * nullspaceyGap
    }

]

