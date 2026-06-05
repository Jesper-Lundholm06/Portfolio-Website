// ===========================================================================
// PROJECT CONTENT — single source of truth.
//
// IMAGES & VIDEO:
//   1. Put your image/video files in the /public folder.
//   2. Reference them below with a leading slash, e.g. '/yatzy-1.jpg'.
//   3. Leave a field as '' or [] to show the built-in placeholder instead.
//
//   cardImage  -> the image on the project card (home page)
//   gallery    -> the images on the project page Gallery section
//   video      -> the project page Video section
//
// To add a NEW project: copy a block and give it a unique `slug`.
// A card + a page at /projects/<slug> are generated automatically.
// ===========================================================================

export const projects = [
  
  {
    slug: 'dart-vision',
    title: 'Dart Vision',
    cardDescription:
      'A dart scoring application that automatically manages scores and match progression, with multiple game modes and a modern interface.',
    tagline:
      "A dart scoring app that handles scores and match progression across multiple game modes, with an interface inspired by professional dart software.",
    technologies: ['JavaScript', 'Frontend Development', 'State Management'],

    // ---- MEDIA (put files in /public, then reference here) ----
    cardImage: 'dartvision-card.jpg', // e.g. '/dart-card.jpg'
    gallery: [       
       { src: '/dartvision-card.jpg', alt: 'Match view', caption: 'Home Page' },
       { src: '/Dartvision-gallary6.png', alt: 'Match view', caption: 'Live scoring' },
       { src: '/Dartvision-gallary2.png', alt: 'Game mode selection', caption: 'Calibration' },
       { src: '/Dartvision-gallary3.png', alt: 'Create account', caption: 'Game setup' },
       { src: '/Dartvision-gallary7.png', alt: 'Match view', caption: 'account stats' },
       { src: '/Dartvision-gallary5.png', alt: 'Game mode selection', caption: 'Heat Map' },
       { src: '/Dartvision-gallary4.png', alt: 'Create account', caption: 'Create Account' },
       

    ],
    video: { src: 'https://www.youtube.com/embed/b3AqB26Uq1Y', type: 'embed' },
    // -----------------------------------------------------------

    overview:
      "Dart Vision is an AI-powered dart scoring system that automatically detects dart positions using two cameras mounted around the dartboard. By combining computer vision with board calibration, the system calculates scores in real time without requiring manual input. The project was inspired by commercial automatic scoring systems, which are often expensive and inaccessible to casual players.",
    challenge:
      'The main challenge was accurately determining where a dart had landed on the board. This required reliable dart detection, camera calibration and translating image coordinates into the correct scoring zones. Small inaccuracies could easily result in incorrect scores, making precision a key requirement.',
    solution:
      'The system uses two cameras to monitor the dartboard from different angles. An object detection model identifies the dart location, while a calibration system maps the detected position to the corresponding scoring segment on the board. The application then calculates and updates scores automatically in real time. The result is a low-cost alternative to commercial dart scoring systems while still providing a practical and accurate user experience.',
    learnings: [
      'Modelling non-trivial game state cleanly in the frontend',
      'Keeping the UI in sync with a single source of truth',
      'Supporting several game modes without duplicating logic',
      'Designing an interface that stays legible during fast play',
    ],
  },
  {
    slug: 'yatzy',
    title: 'Automated Yatzy Game with AI',
    cardDescription:
      'Award-winning graduation project. A camera and computer vision detect physical dice in real time and automatically calculate Yatzy scores.',
    tagline:
      'A camera-driven Yatzy game that reads physical dice in real time and scores the round automatically.',
    award: 'Diploma — Best graduation project in the class',
    technologies: ['Python', 'Flask', 'YOLOv8', 'OpenCV', 'Computer Vision'],

    // ---- MEDIA (put files in /public, then reference here) ----
    cardImage: 'Yatzy-card.jpg', // e.g. '/yatzy-card.jpg'
    gallery: [
       { src: '/Yatzy-card.jpg', alt: 'Match view', caption: 'Home Page' },
       { src: '/Yatzy-gallry2.png', alt: 'Match view', caption: 'Live scoring' },
       { src: '/Yatzy-gallry3.png', alt: 'Game mode selection', caption: 'Calibration' },
       { src: '/Yatzy-gallry4.png', alt: 'Create account', caption: 'Game setup' },
    ],
    video: { src: '', type: 'embed' }, // type: 'embed' (YouTube/Vimeo) or 'file' (.mp4)
    // -----------------------------------------------------------

    overview:
      'A camera-driven Yatzy system that uses artificial intelligence and computer vision to detect and read physical dice in real time. Players roll real dice on a table while the system automatically recognises each die, calculates the result and updates the scorecard without manual input. The project was developed as a graduation project and received a diploma for the best project in the class.',
    challenge:
      'Creating a reliable dice detection system required handling several real-world factors such as varying lighting conditions, overlapping dice, motion blur and different viewing angles. The system also needed to distinguish between moving and stationary dice to avoid reading values before a roll had finished. In addition, the detected results had to be integrated with the full Yatzy scoring system and game logic.',
    solution:
      'A custom-trained YOLOv8 model was developed to detect dice and identify their values directly from a live camera feed. OpenCV was used for image processing and camera handling, while a Flask backend connected the AI system to a web-based game interface. A stability detection mechanism ensured that dice were only read once they had stopped moving, allowing scores to be calculated automatically and accurately. The result was a fully automated Yatzy experience that combines physical gameplay with real-time AI-powered scoring.',
    learnings: [
      'Training and tuning an object-detection model for a real, noisy environment',
      'Designing a detection pipeline that tolerates motion, glare and odd angles',
      'Connecting a computer-vision backend to a responsive game interface',
      'Knowing when a reading is "good enough" to act on in real time',
    ],
  },
  {
    slug: 'plank-inspection',
    title: 'AI-Based Plank Inspection System',
    cardDescription:
      'Real-time defect detection for wooden planks. Computer vision identifies cracks and edge defects and reports live production statistics.',
    tagline:
      'A real-time inspection system that spots cracks and edge defects on wooden planks and reports live production statistics.',
    technologies: ['Python', 'YOLO', 'OpenCV', 'Real-Time Processing'],

    // ---- MEDIA (put files in /public, then reference here) ----
    cardImage: 'Plank-card.jpg', // e.g. '/plank-card.jpg'
    gallery: [
           { src: '/Plank-gallary1.png', alt: 'Match view', caption: 'Live scoring' },
       { src: '/Plank-gallary22.png', alt: 'Match view', caption: 'Live scoring' },
       { src: '/Plank-gallary3.png', alt: 'Game mode selection', caption: 'Calibration' },

    ],
        video: { src: '/Plank-video.mp4', type: 'embed' },

    // -----------------------------------------------------------

    overview:
      'An AI-powered inspection system developed to automate quality control of wooden planks in a production environment. Using computer vision and object detection, the system identifies defects such as cracks and edge damage in real time while simultaneously tracking production statistics. The goal was to reduce the need for manual inspection and provide instant feedback on product quality.',
    challenge:
      'Detecting defects on wooden planks presented several challenges due to variations in wood texture, lighting conditions and defect appearance. Cracks and edge damage can differ significantly in size and shape, making consistent detection difficult. In addition, the system needed to process images fast enough to keep up with a moving production line without sacrificing accuracy.',
    solution:
      'A custom-trained YOLO model was used to detect cracks and edge defects directly from a live camera feed. Training data was collected and manually annotated with bounding boxes to teach the model how to recognise different types of damage. OpenCV handled image processing and camera integration, while the detection results were aggregated into real-time production statistics. The system was later deployed as a Windows service, allowing it to run continuously in a production environment without requiring manual intervention.',
    learnings: [
      'Building a vision pipeline that runs continuously rather than on single images',
      'Balancing detection accuracy against real-time performance',
      'Turning raw detections into useful production metrics',
      'Handling visually different defect types within one model',
    ],
  },
]

export function getProject(slug) {
  return projects.find((p) => p.slug === slug)
}
