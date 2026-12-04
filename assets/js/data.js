/* ==========================================================================
   SITE DATA: edit this file to add projects, publications, and news.
   Keep every quote mark, comma, and bracket in place. See UPDATING.md for
   copy-and-paste examples.
   ========================================================================== */

const SITE_DATA = {

  /* This name is shown in bold in every publication's author list.
     It must match the way you write it in the "authors" lines below. */
  boldAuthor: "K. Hartig",

  /* ------------------------------------------------------------------------
     RESEARCH PROJECTS (shown in this order on the Research page)

     Each project has:
       title         project name
       description   one paragraph of text
       image         optional: { src: "images/file.jpg", alt: "what the image shows" }
                     (delete the whole image line if there is no figure)
       publications  list of papers; use [] if there are none yet
     ------------------------------------------------------------------------ */
  projects: [
    {
      title: "Arctic Cloud Response to Meteorology",
      description:
        "Arctic clouds play a central role in determining how much energy is absorbed by the underlying land, ocean, and sea ice. Particularly in winter, when there is no direct sunlight, clouds trap heat released by the ocean or land to keep the surface warm, whereas clear skies allow the surface to radiate freely and cool rapidly. The amount of time spent in cloudy versus clear conditions helps to set the surface temperature and surface energy budget, but the mechanisms controlling those time scales and their response to a rapidly warming Arctic are unclear. We use a combination of ground-based measurements, reanalysis, and a high-resolution weather model to identify which conditions are (un)favorable for cloud liquid and ice formation.",
      publications: [
        {
          authors: "K. Hartig, J. J. Cassano, M. D. Shupe, & A. Solomon",
          title: "Cloud liquid water path at the North Slope of Alaska has minimal sensitivity to local meteorology in Arctic winter",
          venue: "Atmospheric Chemistry and Physics",
          year: 2026,
          url: "https://doi.org/10.5194/acp-26-12689-2026"
        }
      ]
    },

    {
      title: "Temperature Inversions in the Antarctic Boundary Layer",
      description:
        "In the sunless winter months, the Antarctic surface becomes so cold that it cools and stabilizes the entire lower part of the atmosphere, creating a near-surface layer where temperature increases with height. While these near-surface temperature inversions occur in winter even in the mid-latitudes, the long polar night allows them to grow much deeper in Antarctica, where they alter exchanges of heat and particulates with the snowy surface and suck heat from the ocean surface if blown off the continent. Over the course of two field campaigns at the end of Antarctic winter in 2025 and 2026, we used temperature sensors mounted on vehicles and quadcopter drones to measure temperature variability over the Ross Ice Shelf outside McMurdo Station to see how temperature inversions grow and interact with the surface.",
      image: {
        src: "images/antarctica_project.jpg",
        alt: "A small building blocks the rising sun over a flat, snow-covered landscape with low clouds and mountains in the background."
      },
      publications: []
    },

    {
      title: "Wintertime Teleconnections between Troposphere and Stratosphere",
      description:
        "A vortex forms in the wintertime polar stratosphere every year. While there have been many attempts over the years to identify the upward influence that surface weather has on this vortex and a possible downward influence of vortex disruptions on surface conditions, results vary dramatically across studies. In this project, we use time-lagged Maximum Covariance Analysis to pick out both the time scales and the patterns of both the upward and downward teleconnection between the troposphere and the wintertime stratosphere. While we find good evidence of two time scales for an upward influence that propagates from the surface to the 10 hPa level, we did not detect evidence of a downward influence on surface temperature.",
      publications: [
        {
          authors: "K. Hartig, N. Harnik, & E. Tziperman",
          title: "Identifying Time Scales and Spatial Patterns of Upward and Downward Influences between the Wintertime Troposphere and Stratosphere",
          venue: "Journal of Climate",
          year: 2026,
          url: "https://doi.org/10.1175/JCLI-D-25-0464.1"
        }
      ]
    },

    {
      title: "Cold Air Outbreaks in Modern and Future Climates",
      description:
        "Wintertime cold air outbreaks over continental North America are generally thought to result from Arctic air diverting southward, bringing biting cold with it. Evidence from past warm climates indicates the interior of North America never dropped below freezing even in the depths of winter. But rising temperatures driven by climate change in Arctic winter have not necessarily resulted in fewer or weaker cold air outbreaks. Using data from the CESM model, we demonstrate that Arctic air must receive additional cooling from the surface as it travels over the continent, which may be delaying the decline in cold air outbreaks until Arctic sea ice and North American snow cover retreat further.",
      publications: [
        {
          authors: "K. Hartig & E. Tziperman",
          title: "Suppression of Cold Air Outbreaks Over the Interior of North America in a Warmer Climate",
          venue: "Journal of Climate",
          year: 2024,
          url: "https://doi.org/10.1175/JCLI-D-23-0477.1"
        },
        {
          authors: "K. Hartig, C. P. Loughner, & E. Tziperman",
          title: "Processes Contributing to North American Cold Air Outbreaks Based on Air Parcel Trajectory Analysis",
          venue: "Journal of Climate",
          year: 2023,
          url: "https://doi.org/10.1175/JCLI-D-22-0204.1"
        }
      ]
    }
  ],

  /* ------------------------------------------------------------------------
     NEWS & EVENTS
     One block per year, newest year first. Inside each year, newest item first.
     Each item has:
       type    a short label, such as "Talk", "Outreach", "Field Work", "Service"
       date    shown as written, such as "Sep 2026" or "Aug–Oct 2026"
       title   the main line
       where   venue or location (optional; use "" to leave blank)
       highlight   optional: add  highlight: true,  to fill in the type label
                   (see UPDATING.md); leave it out for a normal item

     To add a new year, copy a whole { year: ..., items: [ ... ] } block and
     paste it ABOVE the most recent year.
     ------------------------------------------------------------------------ */
  news: [
    {
      year: 2026,
      items: [
        {
          type: "Outreach",
          date: "Sep 2026",
          title: "Eyes on the Sky: Studying polar weather with drones and radar, do-over edition!",
          where: "McMurdo Station Sunday Science Lectures"
        },
        {
          type: "Field Work",
          date: "Aug–Oct 2026",
          title: "UAS/Drone measurement of Antarctic boundary layer temperature",
          where: "McMurdo Station, Antarctica"
        },
        {
          type: "Talk",
          date: "Aug 2026",
          title: "Liquid water path is largely insensitive to meteorology in Arctic winter",
          where: "17th Conference on Cloud Physics, AMS Madison Summit"
        },
        {
          type: "Service",
          date: "Aug 2026",
          title: "Python Bootcamp for Earth Science",
          where: "University of Colorado – Boulder"
        },
        {
          type: "Talk",
          date: "May 2026",
          title: "The Surprising Insensitivity of Cloud Liquid Water Path to Meteorology in Arctic Winter",
          where: "NOAA Physical Sciences Laboratory Seminar Series"
        },
        {
          type: "Talk",
          date: "Jan 2026",
          title: "Antarctica: Science in a Frozen World",
          where: "CU-Boulder Atmospheric and Oceanic Sciences Colloquium"
        },
        {
          type: "Outreach",
          date: "Jan 2026",
          title: "Antarctica: Science in a Frozen World",
          where: "Bambei Brewing Company Public Science Lecture Series"
        }
      ]
    },
    {
      year: 2025,
      items: [
        {
          type: "Talk",
          date: "Oct 2025",
          title: "A Tale of Two Poles: Arctic Clouds and Field Notes from Antarctica",
          where: "Harvard University ClimaTea"
        }
      ]
    }
  ]
};
