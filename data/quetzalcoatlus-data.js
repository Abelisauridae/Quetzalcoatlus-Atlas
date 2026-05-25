(function () {
  "use strict";

  window.quetzalcoatlusData = {
    updated: "24 May 2026",
    heroFacts: [
      {
        value: "c. 10-12 m",
        label: "estimated maximum wingspan",
        note: "Q. northropi; reconstruction-dependent"
      },
      {
        value: "c. 69 Ma",
        label: "age of the best-known material",
        note: "Late Maastrichtian"
      },
      {
        value: "Big Bend",
        label: "fossil ground",
        note: "Javelina Formation, Texas"
      }
    ],
    confidenceKey: [
      {
        id: "observed",
        label: "Observed",
        description: "Direct fossil or geological evidence"
      },
      {
        id: "inferred",
        label: "Inferred",
        description: "Interpretation supported by anatomy or context"
      },
      {
        id: "debated",
        label: "Debated",
        description: "Plausible models still under discussion"
      }
    ],
    species: [
      {
        id: "northropi",
        name: "Q. northropi",
        fullName: "Quetzalcoatlus northropi",
        sizeLabel: "Giant species",
        wingspan: 11,
        wingspanText: "c. 10-12 m",
        height: 4.8,
        heightText: "Posture-dependent; comparable in reach to a giraffe",
        remains: "The holotype is giant but limited: principally wing material. Its outline is scaled from smaller, more complete azhdarchid remains.",
        certainty: "The extraordinary scale is real; the exact total dimensions are reconstructed.",
        specimen: "TMM 41450-3",
        evidence: "observed"
      },
      {
        id: "lawsoni",
        name: "Q. lawsoni",
        fullName: "Quetzalcoatlus lawsoni",
        sizeLabel: "Smaller species",
        wingspan: 4.8,
        wingspanText: "c. 4.5-5 m",
        height: 2.25,
        heightText: "Roughly human-to-tall-human head height in a walking pose",
        remains: "Named in 2021 from far more complete material, including hundreds of bones from multiple individuals in Big Bend.",
        certainty: "It supplies much of the anatomical information traditionally used to visualize the giant form.",
        specimen: "TMM 41961 series and referred material",
        evidence: "observed"
      }
    ],
    anatomy: [
      {
        id: "beak",
        label: "Toothless beak",
        x: 18,
        y: 31,
        confidence: "observed",
        heading: "A long, pointed skull",
        body: "Quetzalcoatlus had an elongated, toothless rostrum. In the better represented smaller species, skull material shows a feeding apparatus built for seizing rather than chewing.",
        evidence: "Cranial elements described for Q. lawsoni in the 2021 monograph.",
        uncertainty: "The precise external soft-tissue profile and color are unrecoverable."
      },
      {
        id: "neck",
        label: "Neck",
        x: 42,
        y: 34,
        confidence: "observed",
        heading: "Long, relatively stiff vertebrae",
        body: "The elongated neck was central to the azhdarchid body plan. Joint form constrained how tightly the neck could bend, affecting proposed feeding postures.",
        evidence: "Preserved cervical vertebrae and articulated comparisons.",
        uncertainty: "Exactly how the animal held its neck moment by moment is inferred."
      },
      {
        id: "wing",
        label: "Wing finger",
        x: 69,
        y: 60,
        confidence: "observed",
        heading: "One immense membrane support",
        body: "Like other pterosaurs, the fourth finger carried the major outer wing membrane. Giant Q. northropi wing bones anchor estimates of its record-setting span.",
        evidence: "The giant holotype includes diagnostic wing elements.",
        uncertainty: "The full membrane outline and maximum wingspan vary among reconstructions."
      },
      {
        id: "limbs",
        label: "Walking limbs",
        x: 60,
        y: 80,
        confidence: "inferred",
        heading: "Competent on the ground",
        body: "Limb proportions and trackway evidence from pterodactyloids support a quadrupedal stance. Azhdarchids are widely reconstructed as effective terrestrial walkers.",
        evidence: "Anatomy informs gait; trackways are comparative rather than Quetzalcoatlus footprints.",
        uncertainty: "Its usual walking speed and specific foraging movements were not fossilized."
      }
    ],
    launchPhases: [
      {
        id: "crouch",
        name: "Crouch",
        title: "Set the limbs",
        body: "In the quadrupedal-launch model, the animal first places its forelimbs to store and release the largest propulsive impulse."
      },
      {
        id: "vault",
        name: "Vault",
        title: "Forelimb-powered vault",
        body: "Biomechanical modeling has proposed a powerful four-limbed vault, allowing giant pterosaurs to gain clearance before the first full downstroke."
      },
      {
        id: "airborne",
        name: "Airborne",
        title: "Open the wing",
        body: "Once clear of the ground, the long fourth finger supports a broad membrane. Flight capability is generally accepted; takeoff mechanics remain modeled behavior."
      }
    ],
    launchModels: [
      {
        id: "quadrupedal",
        label: "Quadrupedal model",
        confidence: "inferred",
        title: "A forelimb-driven vault",
        body: "This widely used model treats the strong flight forelimbs as the main launch engine and is illustrated here as a reconstruction."
      },
      {
        id: "bipedal",
        label: "2021 alternative",
        confidence: "debated",
        title: "A bipedal leap proposed",
        body: "Padian and colleagues argued for a bipedal launch reconstruction in the 2021 functional treatment. Competing models turn on joint posture, muscle assumptions, and usable clearance."
      }
    ],
    feedingModels: [
      {
        id: "terrestrial",
        label: "Terrestrial foraging",
        confidence: "inferred",
        heading: "The inland-stalker interpretation",
        body: "Witton and Naish argued that azhdarchids were well suited to walking through terrestrial settings and picking up small animals or carrion. This remains an influential ecological model.",
        caution: "A broad azhdarchid hypothesis, not a preserved feeding event."
      },
      {
        id: "wateredge",
        label: "Shallow-water foraging",
        confidence: "inferred",
        heading: "The Big Bend wetland interpretation",
        body: "The 2021 Quetzalcoatlus studies emphasized lake and channel-margin settings for much material and proposed heron-like picking of small prey in or near shallow water.",
        caution: "Supported by context and functional interpretation, not direct stomach contents."
      },
      {
        id: "skim",
        label: "Skim-feeding",
        confidence: "debated",
        heading: "An unlikely popular image",
        body: "Sustained lower-jaw skimming across open water has poor biomechanical support for azhdarchids and does not match the best current ecological reconstructions.",
        caution: "Included because it is common in older popular depictions."
      }
    ],
    habitatFacts: [
      {
        label: "Formation",
        value: "Javelina Formation"
      },
      {
        label: "Time",
        value: "Late Maastrichtian, c. 69 Ma"
      },
      {
        label: "Setting",
        value: "Inland floodplain channels and lakes"
      },
      {
        label: "Modern location",
        value: "Big Bend National Park, Texas"
      }
    ],
    evidence: [
      {
        id: "giant-wing",
        species: "northropi",
        type: "observed",
        title: "Giant wing material",
        label: "Fossil",
        text: "The Q. northropi holotype preserves enormous wing elements, securely demonstrating an animal in the largest pterosaur size class.",
        source: "Lawson 1975; Andres and Langston 2021"
      },
      {
        id: "giant-outline",
        species: "northropi",
        type: "inferred",
        title: "The giant full-body silhouette",
        label: "Reconstruction",
        text: "Much of the familiar giant outline is scaled or compared from the smaller Quetzalcoatlus material and related azhdarchids because the giant skeleton is fragmentary.",
        source: "Andres and Langston 2021"
      },
      {
        id: "small-series",
        species: "lawsoni",
        type: "observed",
        title: "Rich smaller-bodied sample",
        label: "Fossil",
        text: "Material named Q. lawsoni in 2021 includes far more skeletal coverage and makes detailed functional study possible.",
        source: "Andres and Langston 2021"
      },
      {
        id: "lake-context",
        species: "lawsoni",
        type: "observed",
        title: "Depositional context",
        label: "Geology",
        text: "Clusters of smaller Quetzalcoatlus specimens occur in Javelina Formation deposits interpreted as associated with abandoned channels or alkaline lakes on a floodplain.",
        source: "Lehman 2021"
      },
      {
        id: "walk-feeding",
        species: "both",
        type: "inferred",
        title: "Feeding mode",
        label: "Ecology",
        text: "Ground or margin-walking foraging models are built from anatomy and environments, with different authors emphasizing terrestrial or shallow-water settings.",
        source: "Witton and Naish 2008; Padian et al. 2021"
      },
      {
        id: "launch",
        species: "both",
        type: "debated",
        title: "How it became airborne",
        label: "Biomechanics",
        text: "Quetzalcoatlus is reconstructed as capable of flight, but bipedal and quadrupedal takeoff models make different mechanical assumptions.",
        source: "Padian et al. 2021; comparative launch literature"
      },
      {
        id: "genus-tree",
        species: "both",
        type: "debated",
        title: "Does the genus contain both species?",
        label: "Taxonomy",
        text: "The 2021 monograph recovered two Quetzalcoatlus species as relatives; a 2025 expanded analysis recovered them apart, implying the genus as then defined is polyphyletic.",
        source: "Andres and Langston 2021; Thomas and McDavid 2025"
      }
    ],
    discoveryTimeline: [
      {
        year: "1971",
        title: "Discovery in Big Bend",
        body: "Douglas Lawson finds giant pterosaur bones in Javelina Formation exposures of Big Bend National Park."
      },
      {
        year: "1975",
        title: "Q. northropi is named",
        body: "Lawson describes the giant Texas pterosaur and names Quetzalcoatlus northropi."
      },
      {
        year: "2008",
        title: "Azhdarchid ecology challenged",
        body: "Witton and Naish reject habitual skim-feeding and develop the terrestrial-stalker model for azhdarchids."
      },
      {
        year: "2021",
        title: "The Big Bend memoir",
        body: "A dedicated Journal of Vertebrate Paleontology memoir describes anatomy, habitat, function, and the smaller species Q. lawsoni."
      },
      {
        year: "2025",
        title: "The tree changes",
        body: "Thomas and McDavid's larger azhdarchoid analysis separates Q. northropi and Q. lawsoni, reopening their generic assignment."
      }
    ],
    phylogenies: [
      {
        id: "2021",
        label: "2021 tree",
        title: "One genus, two species",
        statement: "Andres and Langston recovered Q. northropi and Q. lawsoni together within Quetzalcoatlus.",
        branches: [
          { name: "Quetzalcoatlus", children: ["Q. northropi", "Q. lawsoni"] },
          { name: "Other azhdarchids", children: ["Related taxa"] }
        ],
        source: "Andres and Langston 2021"
      },
      {
        id: "2025",
        label: "2025 tree",
        title: "A polyphyletic result",
        statement: "Thomas and McDavid recovered the named species in different parts of their tree. That result tests, rather than automatically renames, the animals.",
        branches: [
          { name: "Lineage A", children: ["Q. northropi", "Other azhdarchids"] },
          { name: "Lineage B", children: ["Q. lawsoni", "Other azhdarchids"] }
        ],
        source: "Thomas and McDavid 2025"
      }
    ],
    questions: [
      {
        question: "Was it the largest flying animal ever?",
        answer: "It is among the largest known flying animals. Exact rankings depend on incomplete remains and wingspan estimates for other giant azhdarchids."
      },
      {
        question: "Was Quetzalcoatlus a dinosaur?",
        answer: "No. It was a pterosaur, an archosaur relative of dinosaurs that evolved powered flight on a separate branch."
      },
      {
        question: "What does its name mean?",
        answer: "Quetzalcoatlus refers to Quetzalcoatl, the Mesoamerican feathered-serpent deity. Q. northropi honors aircraft designer John Knudsen Northrop; Q. lawsoni honors discoverer Douglas Lawson."
      },
      {
        question: "How much did the giant weigh?",
        answer: "No scale exists for a fossil animal, and the giant skeleton is incomplete. Mass estimates depend on the reconstructed body and flight model, so this atlas does not present one number as settled fact."
      },
      {
        question: "Did it have feathers?",
        answer: "Pterosaurs carried filamentous body coverings commonly called pycnofibers. Their detailed distribution and appearance in Quetzalcoatlus are reconstructed."
      },
      {
        question: "Could a giant this size fly?",
        answer: "The scientific literature treats it as a volant pterosaur. How it launched, how often it flew, and its performance envelope depend on modeling assumptions."
      }
    ],
    sources: [
      {
        citation: "Lawson, D. A. 1975. Pterosaur from the Latest Cretaceous of West Texas: Discovery of the Largest Flying Creature.",
        role: "Original description of Q. northropi.",
        href: "https://doi.org/10.1126/science.187.4180.947"
      },
      {
        citation: "Andres, B. and W. Langston, Jr. 2021. Morphology and taxonomy of Quetzalcoatlus.",
        role: "Species, anatomy, specimen inventory, and phylogeny in the JVP memoir.",
        href: "https://doi.org/10.1080/02724634.2021.1907587"
      },
      {
        citation: "Padian, K. et al. 2021. Functional morphology of Quetzalcoatlus.",
        role: "Locomotion, flight, launch, and feeding interpretations.",
        href: "https://doi.org/10.1080/02724634.2020.1780247"
      },
      {
        citation: "Lehman, T. M. 2021. Habitat of the giant pterosaur Quetzalcoatlus.",
        role: "Javelina Formation environments and specimen occurrences.",
        href: "https://doi.org/10.1080/02724634.2019.1593184"
      },
      {
        citation: "Witton, M. P. and D. Naish. 2008. A reappraisal of azhdarchid pterosaur functional morphology and paleoecology.",
        role: "Terrestrial-stalker ecological model and critique of skim-feeding.",
        href: "https://doi.org/10.1371/journal.pone.0002271"
      },
      {
        citation: "Thomas, H. N. and S. N. McDavid. 2025. Enter the dragons: the phylogeny of Azhdarchoidea.",
        role: "Expanded analysis recovering Quetzalcoatlus as polyphyletic.",
        href: "https://doi.org/10.1080/14772019.2025.2569368"
      },
      {
        citation: "National Park Service. Pterosaurs in Big Bend.",
        role: "Big Bend discovery and public fossil context.",
        href: "https://www.nps.gov/bibe/learn/nature/pterosaur.htm"
      }
    ]
  };
})();
