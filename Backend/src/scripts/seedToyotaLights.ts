import prisma from "../config/db.config";

const TOYOTA_PRODUCTS = [
  {
    "title": "Toyota 4700/J100 (2005-2007) Headlight [OEM 81170-60A82]",
    "description": "Toyota 4700/J100 (2005-2007) Headlight. Specification: Sub-assembly. OEM Part Numbers: 81170-60A82 / 81130-60A92. Packing: 6pcs per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126282486-toyota_light_no_1.jpg",
    "oemNumber": "81170-60A82 / 81130-60A92",
    "make": "TOYOTA",
    "model": "4700/J100",
    "yearRange": "2005-2007",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 30,
    "finish": null,
    "tag": "OEM Headlight",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "4700/J100",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2005-2007",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-60A82 / 81130-60A92",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$30 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "6pcs",
        "order": 7
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 8
      }
    ]
  },
  {
    "title": "Toyota Prado (2003-2004) Headlight [OEM 81170-6A051]",
    "description": "Toyota Prado (2003-2004) Headlight. Specification: Sub-assembly, Halogen. OEM Part Numbers: 81170-6A051 / 81130-6A221. Packing: 4 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126283346-toyota_light_no_2.jpg",
    "oemNumber": "81170-6A051 / 81130-6A221",
    "make": "TOYOTA",
    "model": "Prado",
    "yearRange": "2003-2004",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 26,
    "finish": null,
    "tag": "Halogen",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Prado",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2003-2004",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-6A051 / 81130-6A221",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, Halogen",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$26 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 7
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 8
      }
    ]
  },
  {
    "title": "Toyota Prado (2003-2004) Headlight [OEM 81170-6A061]",
    "description": "Toyota Prado (2003-2004) Headlight. Specification: Sub-assembly, Halogen. OEM Part Numbers: 81170-6A061 / 81130-6A231. Packing: 4 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126283346-toyota_light_no_2.jpg",
    "oemNumber": "81170-6A061 / 81130-6A231",
    "make": "TOYOTA",
    "model": "Prado",
    "yearRange": "2003-2004",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 28,
    "finish": null,
    "tag": "Halogen",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Prado",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2003-2004",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-6A061 / 81130-6A231",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, Halogen",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$28 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 7
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 8
      }
    ]
  },
  {
    "title": "Toyota Prado (2014) Headlight [OEM 81150-0G060]",
    "description": "Toyota Prado (2014) Headlight. Specification: Full Assembly, LED. OEM Part Numbers: 81150-0G060 / 81110-0G060. Packing: 2 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126284095-toyota_light_no_4.jpg",
    "oemNumber": "81150-0G060 / 81110-0G060",
    "make": "TOYOTA",
    "model": "Prado",
    "yearRange": "2014",
    "position": "Front Left / Right",
    "condition": "OEM Full Assembly",
    "price": 83,
    "finish": null,
    "tag": "Full LED",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Prado",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2014",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81150-0G060 / 81110-0G060",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Full Assembly, LED",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$83 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "2",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Prado(Modified) (2014) Headlight [Ref #5]",
    "description": "Toyota Prado(Modified) (2014) Headlight. Specification: Full Assembly, LED. Packing: 2 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126284565-toyota_light_no_5.jpg",
    "oemNumber": null,
    "make": "TOYOTA",
    "model": "Prado(Modified)",
    "yearRange": "2014",
    "position": "Front Left / Right",
    "condition": "Modified / Retrofit Assembly",
    "price": 61,
    "finish": null,
    "tag": "Full LED",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Prado(Modified)",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2014",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "On Request",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Full Assembly, LED",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$61 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "2",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Prado (2014) Headlight [Ref #6]",
    "description": "Toyota Prado (2014) Headlight. Specification: Low Trim, Halogen. Packing: 2 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126285094-toyota_light_no_6.jpg",
    "oemNumber": null,
    "make": "TOYOTA",
    "model": "Prado",
    "yearRange": "2014",
    "position": "Front Left / Right",
    "condition": "OEM Low Trim Assembly",
    "price": 42,
    "finish": null,
    "tag": "Halogen",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Prado",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2014",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "On Request",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Low Trim, Halogen",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$42 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "2",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Prado (2018) Headlight [OEM 81170-0G100]",
    "description": "Toyota Prado (2018) Headlight. Specification: Sub-assembly, LED. OEM Part Numbers: 81170-0G100 / 81130-0G100. Packing: 2 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126285567-toyota_light_no_7.jpg",
    "oemNumber": "81170-0G100 / 81130-0G100",
    "make": "TOYOTA",
    "model": "Prado",
    "yearRange": "2018",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 129,
    "finish": null,
    "tag": "Full LED",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Prado",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2018",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-0G100 / 81130-0G100",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, LED",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$129 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "2",
        "order": 7
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 8
      }
    ]
  },
  {
    "title": "Toyota Prado(Modified) (2018) Headlight [OEM 81170-0G100]",
    "description": "Toyota Prado(Modified) (2018) Headlight. Specification: Sub-assembly, LED. OEM Part Numbers: 81170-0G100 / 81130-0G100. Packing: 2 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126286053-toyota_light_no_8.jpg",
    "oemNumber": "81170-0G100 / 81130-0G100",
    "make": "TOYOTA",
    "model": "Prado(Modified)",
    "yearRange": "2018",
    "position": "Front Left / Right",
    "condition": "Modified / Retrofit Assembly",
    "price": 83,
    "finish": null,
    "tag": "Full LED",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Prado(Modified)",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2018",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-0G100 / 81130-0G100",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, LED",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$83 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "2",
        "order": 7
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 8
      }
    ]
  },
  {
    "title": "Toyota Land Cruiser (2010-2012) Headlight [OEM 81185-60F20]",
    "description": "Toyota Land Cruiser (2010-2012) Headlight. Specification: Sub-assembly, LED. OEM Part Numbers: 81185-60F20 / 81145-60F20. Packing: 2 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126286281-toyota_light_no_9.jpg",
    "oemNumber": "81185-60F20 / 81145-60F20",
    "make": "TOYOTA",
    "model": "Land Cruiser",
    "yearRange": "2010-2012",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 55,
    "finish": null,
    "tag": "Full LED",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Land Cruiser",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2010-2012",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81185-60F20 / 81145-60F20",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, LED",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$55 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "2",
        "order": 7
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 8
      }
    ]
  },
  {
    "title": "Toyota Land Cruiser (2016) Headlight [OEM 81106-60K52]",
    "description": "Toyota Land Cruiser (2016) Headlight. Specification: Full Assembly,  LED+AFS. OEM Part Numbers: 81106-60K52 / 81105-60K52. Packing: 2 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126282856-toyota_light_no_10.jpg",
    "oemNumber": "81106-60K52 / 81105-60K52",
    "make": "TOYOTA",
    "model": "Land Cruiser",
    "yearRange": "2016",
    "position": "Front Left / Right",
    "condition": "OEM Full Assembly",
    "price": 111,
    "finish": null,
    "tag": "LED + AFS",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Land Cruiser",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2016",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81106-60K52 / 81105-60K52",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Full Assembly,  LED+AFS",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$111 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "2",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Land Cruiser (2016) Headlight [OEM 81106-60P50]",
    "description": "Toyota Land Cruiser (2016) Headlight. Specification: Full Assembly,  LED+AFS. OEM Part Numbers: 81106-60P50 / 81105-60P50. Packing: 2 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126282856-toyota_light_no_10.jpg",
    "oemNumber": "81106-60P50 / 81105-60P50",
    "make": "TOYOTA",
    "model": "Land Cruiser",
    "yearRange": "2016",
    "position": "Front Left / Right",
    "condition": "OEM Full Assembly",
    "price": 111,
    "finish": null,
    "tag": "LED + AFS",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Land Cruiser",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2016",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81106-60P50 / 81105-60P50",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Full Assembly,  LED+AFS",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$111 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "2",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Land Cruiser (2016) Headlight [Ref #12]",
    "description": "Toyota Land Cruiser (2016) Headlight. Specification: Full Assembly,  LED+AFS. Type: Modified / Retrofit Upgrade. Packing: 2 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126282856-toyota_light_no_10.jpg",
    "oemNumber": null,
    "make": "TOYOTA",
    "model": "Land Cruiser",
    "yearRange": "2016",
    "position": "Front Left / Right",
    "condition": "Modified / Retrofit Assembly",
    "price": 83,
    "finish": null,
    "tag": "LED + AFS",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Land Cruiser",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2016",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "Modified / Retrofit",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Full Assembly,  LED+AFS",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$83 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "2",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Land Cruiser (2016) Headlight [Ref #13]",
    "description": "Toyota Land Cruiser (2016) Headlight. Specification: Full Assembly,  LED+AFS. Type: Modified / Retrofit Upgrade. Packing: 2 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126282925-toyota_light_no_13.jpg",
    "oemNumber": null,
    "make": "TOYOTA",
    "model": "Land Cruiser",
    "yearRange": "2016",
    "position": "Front Left / Right",
    "condition": "Modified / Retrofit Assembly",
    "price": 83,
    "finish": null,
    "tag": "LED + AFS",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Land Cruiser",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2016",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "Modified / Retrofit",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Full Assembly,  LED+AFS",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$83 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "2",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Levin (2019-2020) Headlight [OEM 81150-02V40]",
    "description": "Toyota Levin (2019-2020) Headlight. Specification: Full Assembly, LED. OEM Part Numbers: 81150-02V40 / 81110-02V40. Packing: 4 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126282989-toyota_light_no_14.jpg",
    "oemNumber": "81150-02V40 / 81110-02V40",
    "make": "TOYOTA",
    "model": "Levin",
    "yearRange": "2019-2020",
    "position": "Front Left / Right",
    "condition": "OEM Full Assembly",
    "price": 41,
    "finish": null,
    "tag": "Full LED",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Levin",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2019-2020",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81150-02V40 / 81110-02V40",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Full Assembly, LED",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$41 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Levin (2019-2020) Headlight [OEM 81150-02V50]",
    "description": "Toyota Levin (2019-2020) Headlight. Specification: Full Assembly, LEC. OEM Part Numbers: 81150-02V50 / 81110-02V50. Packing: 4 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126283053-toyota_light_no_15.jpg",
    "oemNumber": "81150-02V50 / 81110-02V50",
    "make": "TOYOTA",
    "model": "Levin",
    "yearRange": "2019-2020",
    "position": "Front Left / Right",
    "condition": "OEM Full Assembly",
    "price": 102,
    "finish": null,
    "tag": "Full LED",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Levin",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2019-2020",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81150-02V50 / 81110-02V50",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Full Assembly, LEC",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$102 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Levin Hybrid (2016) Headlight [OEM 81150-02K20]",
    "description": "Toyota Levin Hybrid (2016) Headlight. Specification: Full Assembly, LED. OEM Part Numbers: 81150-02K20 / 81110-02K20. Packing: 4 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126283103-toyota_light_no_16.jpg",
    "oemNumber": "81150-02K20 / 81110-02K20",
    "make": "TOYOTA",
    "model": "Levin Hybrid",
    "yearRange": "2016",
    "position": "Front Left / Right",
    "condition": "OEM Full Assembly",
    "price": 74,
    "finish": null,
    "tag": "Full LED",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Levin Hybrid",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2016",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81150-02K20 / 81110-02K20",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Full Assembly, LED",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$74 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Levin (2017) Headlight [OEM 81170-02S00]",
    "description": "Toyota Levin (2017) Headlight. OEM Part Numbers: 81170-02S00 / 81130-02S00. Packing: 4 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126283156-toyota_light_no_17.png",
    "oemNumber": "81170-02S00 / 81130-02S00",
    "make": "TOYOTA",
    "model": "Levin",
    "yearRange": "2017",
    "position": "Front Left / Right",
    "condition": "OEM Replacement",
    "price": 41,
    "finish": null,
    "tag": "OEM Headlight",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Levin",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2017",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-02S00 / 81130-02S00",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "OEM Replacement",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$41 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Camry (2018) Headlight [OEM 81150-06E50]",
    "description": "Toyota Camry (2018) Headlight. Specification: Full Assembly, LEC +AFS. OEM Part Numbers: 81150-06E50 / 81110-06E50. Packing: 4 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126283294-toyota_light_no_18.jpg",
    "oemNumber": "81150-06E50 / 81110-06E50",
    "make": "TOYOTA",
    "model": "Camry",
    "yearRange": "2018",
    "position": "Front Left / Right",
    "condition": "OEM Full Assembly",
    "price": 63,
    "finish": null,
    "tag": "LED + AFS",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Camry",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2018",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81150-06E50 / 81110-06E50",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Full Assembly, LEC +AFS",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$63 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Camry (2018) Headlight [OEM 81150-06E60]",
    "description": "Toyota Camry (2018) Headlight. Specification: Full Assembly, LED +AFS. OEM Part Numbers: 81150-06E60 / 81110-06E60. Packing: 4 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126283294-toyota_light_no_18.jpg",
    "oemNumber": "81150-06E60 / 81110-06E60",
    "make": "TOYOTA",
    "model": "Camry",
    "yearRange": "2018",
    "position": "Front Left / Right",
    "condition": "OEM Full Assembly",
    "price": 63,
    "finish": null,
    "tag": "LED + AFS",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Camry",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2018",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81150-06E60 / 81110-06E60",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Full Assembly, LED +AFS",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$63 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Camry (2018) Headlight [OEM 81150-06E70]",
    "description": "Toyota Camry (2018) Headlight. Specification: Full Assembly, LED +AFS. OEM Part Numbers: 81150-06E70 / 81110-06E70. Packing: 4 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126283294-toyota_light_no_18.jpg",
    "oemNumber": "81150-06E70 / 81110-06E70",
    "make": "TOYOTA",
    "model": "Camry",
    "yearRange": "2018",
    "position": "Front Left / Right",
    "condition": "OEM Full Assembly",
    "price": 63,
    "finish": null,
    "tag": "LED + AFS",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Camry",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2018",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81150-06E70 / 81110-06E70",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Full Assembly, LED +AFS",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$63 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Camry (2021) Headlight [OEM 81170-06G20]",
    "description": "Toyota Camry (2021) Headlight. Specification: Full Assembly. OEM Part Numbers: 81170-06G20 / 81130-06G20. Packing: 4 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126283396-toyota_light_no_21.jpg",
    "oemNumber": "81170-06G20 / 81130-06G20",
    "make": "TOYOTA",
    "model": "Camry",
    "yearRange": "2021",
    "position": "Front Left / Right",
    "condition": "OEM Full Assembly",
    "price": 68,
    "finish": null,
    "tag": "OEM Headlight",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Camry",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2021",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-06G20 / 81130-06G20",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Full Assembly",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$68 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Camry (2024) Headlight [Ref #23]",
    "description": "Toyota Camry (2024) Headlight.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126283446-toyota_light_no_23.jpg",
    "oemNumber": null,
    "make": "TOYOTA",
    "model": "Camry",
    "yearRange": "2024",
    "position": "Front Left / Right",
    "condition": "OEM Replacement",
    "price": null,
    "finish": null,
    "tag": "OEM Headlight",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Camry",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2024",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "On Request",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "OEM Replacement",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      }
    ]
  },
  {
    "title": "Toyota Camry (2015) Headlight [OEM 81170-06D10]",
    "description": "Toyota Camry (2015) Headlight. Specification: Sub-assembly, Halogen. OEM Part Numbers: 81170-06D10 / 81130-06D10. Packing: 4 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126283493-toyota_light_no_24.jpg",
    "oemNumber": "81170-06D10 / 81130-06D10",
    "make": "TOYOTA",
    "model": "Camry",
    "yearRange": "2015",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 36,
    "finish": null,
    "tag": "Halogen",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Camry",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2015",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-06D10 / 81130-06D10",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, Halogen",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$36 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 7
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 8
      }
    ]
  },
  {
    "title": "Toyota Camry (2015) Headlight [OEM 81185-06D20]",
    "description": "Toyota Camry (2015) Headlight. Specification: Sub-assembly, Xenon. OEM Part Numbers: 81185-06D20 / 81145-06D20. Packing: 4 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126283493-toyota_light_no_24.jpg",
    "oemNumber": "81185-06D20 / 81145-06D20",
    "make": "TOYOTA",
    "model": "Camry",
    "yearRange": "2015",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 36,
    "finish": null,
    "tag": "Bi-Xenon",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Camry",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2015",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81185-06D20 / 81145-06D20",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, Xenon",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$36 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 7
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 8
      }
    ]
  },
  {
    "title": "Toyota Camry (2015) Headlight [OEM 81170-06A00]",
    "description": "Toyota Camry (2015) Headlight. Specification: Sub-assembly, Halogen. OEM Part Numbers: 81170-06A00 / 81130-06A00. Packing: 4 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126283546-toyota_light_no_26.jpg",
    "oemNumber": "81170-06A00 / 81130-06A00",
    "make": "TOYOTA",
    "model": "Camry",
    "yearRange": "2015",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 33,
    "finish": null,
    "tag": "Halogen",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Camry",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2015",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-06A00 / 81130-06A00",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, Halogen",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$33 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 7
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 8
      }
    ]
  },
  {
    "title": "Toyota Camry (2012) Headlight [OEM 81185-06A10]",
    "description": "Toyota Camry (2012) Headlight. Specification: Sub-assembly, Xenon. OEM Part Numbers: 81185-06A10 / 81145-06A10. Packing: 4 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126283546-toyota_light_no_26.jpg",
    "oemNumber": "81185-06A10 / 81145-06A10",
    "make": "TOYOTA",
    "model": "Camry",
    "yearRange": "2012",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 33,
    "finish": null,
    "tag": "Bi-Xenon",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Camry",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2012",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81185-06A10 / 81145-06A10",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, Xenon",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$33 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 7
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 8
      }
    ]
  },
  {
    "title": "Toyota Camry (2009-2010) Headlight [OEM 81170-06620]",
    "description": "Toyota Camry (2009-2010) Headlight. Specification: Sub-assembly, Halogen. OEM Part Numbers: 81170-06620 / 81130-06620. Packing: 4 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126283593-toyota_light_no_28.jpg",
    "oemNumber": "81170-06620 / 81130-06620",
    "make": "TOYOTA",
    "model": "Camry",
    "yearRange": "2009-2010",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 33,
    "finish": null,
    "tag": "Halogen",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Camry",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2009-2010",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-06620 / 81130-06620",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, Halogen",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$33 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 7
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 8
      }
    ]
  },
  {
    "title": "Toyota Camry (2009-2010) Headlight [OEM 81185-06630]",
    "description": "Toyota Camry (2009-2010) Headlight. Specification: Sub-assembly, Xenon. OEM Part Numbers: 81185-06630 / 81145-06630. Packing: 4 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126283644-toyota_light_no_29.jpg",
    "oemNumber": "81185-06630 / 81145-06630",
    "make": "TOYOTA",
    "model": "Camry",
    "yearRange": "2009-2010",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 33,
    "finish": null,
    "tag": "Bi-Xenon",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Camry",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2009-2010",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81185-06630 / 81145-06630",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, Xenon",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$33 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 7
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 8
      }
    ]
  },
  {
    "title": "Toyota Camry (2006-2008) Headlight [OEM 81185-06400]",
    "description": "Toyota Camry (2006-2008) Headlight. Specification: Sub-assembly, Xenon. OEM Part Numbers: 81185-06400 / 81145-06400. Packing: 4 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126283697-toyota_light_no_30.jpg",
    "oemNumber": "81185-06400 / 81145-06400",
    "make": "TOYOTA",
    "model": "Camry",
    "yearRange": "2006-2008",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 31,
    "finish": null,
    "tag": "Bi-Xenon",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Camry",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2006-2008",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81185-06400 / 81145-06400",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, Xenon",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$31 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 7
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 8
      }
    ]
  },
  {
    "title": "Toyota Camry (2006-2008) Headlight [OEM 81185-06410]",
    "description": "Toyota Camry (2006-2008) Headlight. Specification: Sub-assembly, Xenon+AFS. OEM Part Numbers: 81185-06410 / 81145-06410. Packing: 4 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126283697-toyota_light_no_30.jpg",
    "oemNumber": "81185-06410 / 81145-06410",
    "make": "TOYOTA",
    "model": "Camry",
    "yearRange": "2006-2008",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 78,
    "finish": null,
    "tag": "Bi-Xenon",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Camry",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2006-2008",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81185-06410 / 81145-06410",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, Xenon+AFS",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$78 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 7
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 8
      }
    ]
  },
  {
    "title": "Toyota Crown (2005) Headlight [OEM 81185-0N010]",
    "description": "Toyota Crown (2005) Headlight. OEM Part Numbers: 81185-0N010 / 81145-0N010. Packing: 4 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126283744-toyota_light_no_32.jpg",
    "oemNumber": "81185-0N010 / 81145-0N010",
    "make": "TOYOTA",
    "model": "Crown",
    "yearRange": "2005",
    "position": "Front Left / Right",
    "condition": "OEM Replacement",
    "price": 50,
    "finish": null,
    "tag": "OEM Headlight",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Crown",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2005",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81185-0N010 / 81145-0N010",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "OEM Replacement",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$50 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Crown (2010) Headlight [OEM 81185/81145-0N070]",
    "description": "Toyota Crown (2010) Headlight. OEM Part Numbers: 81185/81145-0N070. Packing: 2 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126283793-toyota_light_no_33.jpg",
    "oemNumber": "81185/81145-0N070",
    "make": "TOYOTA",
    "model": "Crown",
    "yearRange": "2010",
    "position": "Front Left / Right",
    "condition": "OEM Replacement",
    "price": 102,
    "finish": null,
    "tag": "OEM Headlight",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Crown",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2010",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81185/81145-0N070",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "OEM Replacement",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$102 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "2",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Crown (2010) Headlight [OEM 81185/81145-0N090]",
    "description": "Toyota Crown (2010) Headlight. OEM Part Numbers: 81185/81145-0N090. Packing: 2 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126283845-toyota_light_no_34.jpg",
    "oemNumber": "81185/81145-0N090",
    "make": "TOYOTA",
    "model": "Crown",
    "yearRange": "2010",
    "position": "Front Left / Right",
    "condition": "OEM Replacement",
    "price": 111,
    "finish": null,
    "tag": "OEM Headlight",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Crown",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2010",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81185/81145-0N090",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "OEM Replacement",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$111 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "2",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Crown (2013) Headlight [OEM 81185/81145-0N100]",
    "description": "Toyota Crown (2013) Headlight. OEM Part Numbers: 81185/81145-0N100. Packing: 2 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126283893-toyota_light_no_35.jpg",
    "oemNumber": "81185/81145-0N100",
    "make": "TOYOTA",
    "model": "Crown",
    "yearRange": "2013",
    "position": "Front Left / Right",
    "condition": "OEM Replacement",
    "price": 129,
    "finish": null,
    "tag": "OEM Headlight",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Crown",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2013",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81185/81145-0N100",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "OEM Replacement",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$129 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "2",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Crown (2015) Headlight [OEM 81150-0N110]",
    "description": "Toyota Crown (2015) Headlight. Specification: Full Assembly. OEM Part Numbers: 81150-0N110 / 81110-0N110. Packing: 4 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126283942-toyota_light_no_36.jpg",
    "oemNumber": "81150-0N110 / 81110-0N110",
    "make": "TOYOTA",
    "model": "Crown",
    "yearRange": "2015",
    "position": "Front Left / Right",
    "condition": "OEM Full Assembly",
    "price": 102,
    "finish": null,
    "tag": "OEM Headlight",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Crown",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2015",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81150-0N110 / 81110-0N110",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Full Assembly",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$102 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Avalon (2020-2021) Headlight [OEM 81170-07190]",
    "description": "Toyota Avalon (2020-2021) Headlight. Specification: Sub-assembly, LED. OEM Part Numbers: 81170-07190 / 81130-07190. Trim / Finish: Black. Packing: 2 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126283994-toyota_light_no_37.jpg",
    "oemNumber": "81170-07190 / 81130-07190",
    "make": "TOYOTA",
    "model": "Avalon",
    "yearRange": "2020-2021",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 81,
    "finish": "Black",
    "tag": "Full LED",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Avalon",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2020-2021",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-07190 / 81130-07190",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, LED",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$81 USD",
        "order": 6
      },
      {
        "name": "Remark / Trim",
        "value": "Black",
        "order": 7
      },
      {
        "name": "QTY / BOX",
        "value": "2",
        "order": 8
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 9
      }
    ]
  },
  {
    "title": "Toyota Avalon (2020-2021) Headlight [OEM 81170-07240]",
    "description": "Toyota Avalon (2020-2021) Headlight. Specification: Sub-assembly, LED. OEM Part Numbers: 81170-07240 / 81130-07240. Trim / Finish: Grey. Packing: 2 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126283994-toyota_light_no_37.jpg",
    "oemNumber": "81170-07240 / 81130-07240",
    "make": "TOYOTA",
    "model": "Avalon",
    "yearRange": "2020-2021",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 81,
    "finish": "Grey",
    "tag": "Full LED",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Avalon",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2020-2021",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-07240 / 81130-07240",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, LED",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$81 USD",
        "order": 6
      },
      {
        "name": "Remark / Trim",
        "value": "Grey",
        "order": 7
      },
      {
        "name": "QTY / BOX",
        "value": "2",
        "order": 8
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 9
      }
    ]
  },
  {
    "title": "Toyota Avalon (2022) Headlight [OEM 81150-07300]",
    "description": "Toyota Avalon (2022) Headlight. OEM Part Numbers: 81150-07300 / 81110-07300. Packing: 2 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126284046-toyota_light_no_39.jpg",
    "oemNumber": "81150-07300 / 81110-07300",
    "make": "TOYOTA",
    "model": "Avalon",
    "yearRange": "2022",
    "position": "Front Left / Right",
    "condition": "OEM Replacement",
    "price": 148,
    "finish": null,
    "tag": "OEM Headlight",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Avalon",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2022",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81150-07300 / 81110-07300",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "OEM Replacement",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$148 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "2",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Avalon (2024) Headlight [OEM 81150-YK070]",
    "description": "Toyota Avalon (2024) Headlight. OEM Part Numbers: 81150-YK070 / 81110-YK070. Packing: 2 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126284046-toyota_light_no_39.jpg",
    "oemNumber": "81150-YK070 / 81110-YK070",
    "make": "TOYOTA",
    "model": "Avalon",
    "yearRange": "2024",
    "position": "Front Left / Right",
    "condition": "OEM Replacement",
    "price": 148,
    "finish": null,
    "tag": "OEM Headlight",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Avalon",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2024",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81150-YK070 / 81110-YK070",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "OEM Replacement",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$148 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "2",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Allion Headlight [OEM 81150-02Q00]",
    "description": "Toyota Allion Headlight. OEM Part Numbers: 81150-02Q00 / 81110-02Q00.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126284147-toyota_light_no_41.jpg",
    "oemNumber": "81150-02Q00 / 81110-02Q00",
    "make": "TOYOTA",
    "model": "Allion",
    "yearRange": null,
    "position": "Front Left / Right",
    "condition": "OEM Replacement",
    "price": 118,
    "finish": null,
    "tag": "OEM Headlight",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Allion",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "Standard",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81150-02Q00 / 81110-02Q00",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "OEM Replacement",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$118 USD",
        "order": 6
      }
    ]
  },
  {
    "title": "Toyota RAV4 (2019-2020) Headlight [OEM 81150-0R200]",
    "description": "Toyota RAV4 (2019-2020) Headlight. Specification: Full Assembly, LED. OEM Part Numbers: 81150-0R200 / 81110-0R200. Trim / Finish: High Trim.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126284194-toyota_light_no_42.jpg",
    "oemNumber": "81150-0R200 / 81110-0R200",
    "make": "TOYOTA",
    "model": "RAV4",
    "yearRange": "2019-2020",
    "position": "Front Left / Right",
    "condition": "OEM Full Assembly",
    "price": 114,
    "finish": "High Trim",
    "tag": "Full LED",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "RAV4",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2019-2020",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81150-0R200 / 81110-0R200",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Full Assembly, LED",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$114 USD",
        "order": 6
      },
      {
        "name": "Remark / Trim",
        "value": "High Trim",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota RAV4 (2019-2020) Headlight [OEM 81150-0R190]",
    "description": "Toyota RAV4 (2019-2020) Headlight. Specification: Full Assembly, LED. OEM Part Numbers: 81150-0R190 / 81110-0R190. Packing: 4 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126284236-toyota_light_no_43.jpg",
    "oemNumber": "81150-0R190 / 81110-0R190",
    "make": "TOYOTA",
    "model": "RAV4",
    "yearRange": "2019-2020",
    "position": "Front Left / Right",
    "condition": "OEM Full Assembly",
    "price": 68,
    "finish": null,
    "tag": "Full LED",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "RAV4",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2019-2020",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81150-0R190 / 81110-0R190",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Full Assembly, LED",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$68 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota RAV4 (2009-2013) Headlight [OEM 81170-0R030]",
    "description": "Toyota RAV4 (2009-2013) Headlight. Specification: Sub-assembly, Halogen White. OEM Part Numbers: 81170-0R030 / 81130-0R030. Packing: 4 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126284284-toyota_light_no_44.jpg",
    "oemNumber": "81170-0R030 / 81130-0R030",
    "make": "TOYOTA",
    "model": "RAV4",
    "yearRange": "2009-2013",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 37,
    "finish": null,
    "tag": "Halogen",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "RAV4",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2009-2013",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-0R030 / 81130-0R030",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, Halogen White",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$37 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 7
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 8
      }
    ]
  },
  {
    "title": "Toyota Vios (2008) Headlight [OEM 81170-0D370]",
    "description": "Toyota Vios (2008) Headlight. Specification: Manual Adjustment. OEM Part Numbers: 81170-0D370 / 81130-0D370. Packing: 6 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126284332-toyota_light_no_45.jpg",
    "oemNumber": "81170-0D370 / 81130-0D370",
    "make": "TOYOTA",
    "model": "Vios",
    "yearRange": "2008",
    "position": "Front Left / Right",
    "condition": "OEM Replacement",
    "price": 20,
    "finish": null,
    "tag": "OEM Headlight",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Vios",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2008",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-0D370 / 81130-0D370",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Manual Adjustment",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$20 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "6",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Vios (2014) Headlight [OEM 81170-0D540]",
    "description": "Toyota Vios (2014) Headlight. Specification: Sub-assembly, Halogen. OEM Part Numbers: 81170-0D540 / 81130-0D540. Trim / Finish: High Trim. Packing: 6 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126284379-toyota_light_no_46.jpg",
    "oemNumber": "81170-0D540 / 81130-0D540",
    "make": "TOYOTA",
    "model": "Vios",
    "yearRange": "2014",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 26,
    "finish": "High Trim",
    "tag": "Halogen",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Vios",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2014",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-0D540 / 81130-0D540",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, Halogen",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$26 USD",
        "order": 6
      },
      {
        "name": "Remark / Trim",
        "value": "High Trim",
        "order": 7
      },
      {
        "name": "QTY / BOX",
        "value": "6",
        "order": 8
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 9
      }
    ]
  },
  {
    "title": "Toyota Vios (2016) Headlight [OEM 81170-0DE10]",
    "description": "Toyota Vios (2016) Headlight. Specification: Sub-assembly, Halogen. OEM Part Numbers: 81170-0DE10 / 81130-0DE10. Packing: 4 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126284428-toyota_light_no_47.jpg",
    "oemNumber": "81170-0DE10 / 81130-0DE10",
    "make": "TOYOTA",
    "model": "Vios",
    "yearRange": "2016",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 31,
    "finish": null,
    "tag": "Halogen",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Vios",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2016",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-0DE10 / 81130-0DE10",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, Halogen",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$31 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 7
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 8
      }
    ]
  },
  {
    "title": "Toyota Vios (2016) Headlight [OEM 81170-0DL10]",
    "description": "Toyota Vios (2016) Headlight. Specification: Sub-assembly, Halogen. OEM Part Numbers: 81170-0DL10 / 81130-0DL10. Packing: 4 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126284473-toyota_light_no_48.jpg",
    "oemNumber": "81170-0DL10 / 81130-0DL10",
    "make": "TOYOTA",
    "model": "Vios",
    "yearRange": "2016",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 31,
    "finish": null,
    "tag": "Halogen",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Vios",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2016",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-0DL10 / 81130-0DL10",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, Halogen",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$31 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 7
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 8
      }
    ]
  },
  {
    "title": "Toyota Vios (2020) Headlight [OEM 81170-0DN90]",
    "description": "Toyota Vios (2020) Headlight. OEM Part Numbers: 81170-0DN90 / 81130-0DN90. Packing: 4 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126284520-toyota_light_no_49.jpg",
    "oemNumber": "81170-0DN90 / 81130-0DN90",
    "make": "TOYOTA",
    "model": "Vios",
    "yearRange": "2020",
    "position": "Front Left / Right",
    "condition": "OEM Replacement",
    "price": 41,
    "finish": null,
    "tag": "OEM Headlight",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Vios",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2020",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-0DN90 / 81130-0DN90",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "OEM Replacement",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$41 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Yaris L (2014) Headlight [OEM 81170-0D551]",
    "description": "Toyota Yaris L (2014) Headlight. Specification: Sub-assembly, Halogen. OEM Part Numbers: 81170-0D551 / 81130-0D551. Packing: 4 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126284612-toyota_light_no_50.jpg",
    "oemNumber": "81170-0D551 / 81130-0D551",
    "make": "TOYOTA",
    "model": "Yaris L",
    "yearRange": "2014",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 31,
    "finish": null,
    "tag": "Halogen",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Yaris L",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2014",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-0D551 / 81130-0D551",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, Halogen",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$31 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 7
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 8
      }
    ]
  },
  {
    "title": "Toyota Yaris L (2016) Headlight [OEM 81170-0DE30]",
    "description": "Toyota Yaris L (2016) Headlight. Specification: Sub-assembly, Halogen. OEM Part Numbers: 81170-0DE30 / 81130-0DE30. Packing: 4 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126284659-toyota_light_no_51.jpg",
    "oemNumber": "81170-0DE30 / 81130-0DE30",
    "make": "TOYOTA",
    "model": "Yaris L",
    "yearRange": "2016",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 33,
    "finish": null,
    "tag": "Halogen",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Yaris L",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2016",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-0DE30 / 81130-0DE30",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, Halogen",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$33 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 7
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 8
      }
    ]
  },
  {
    "title": "Toyota Yaris L (2020) Headlight [OEM 81150-YL020]",
    "description": "Toyota Yaris L (2020) Headlight. Specification: Full Assembly,  LED+AFS. OEM Part Numbers: 81150-YL020 / 81110-YL020. Packing: 2 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126284710-toyota_light_no_52.jpg",
    "oemNumber": "81150-YL020 / 81110-YL020",
    "make": "TOYOTA",
    "model": "Yaris L",
    "yearRange": "2020",
    "position": "Front Left / Right",
    "condition": "OEM Full Assembly",
    "price": 83,
    "finish": null,
    "tag": "LED + AFS",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Yaris L",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2020",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81150-YL020 / 81110-YL020",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Full Assembly,  LED+AFS",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$83 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "2",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Wildlander (2020) Headlight [OEM 81150-0R210]",
    "description": "Toyota Wildlander (2020) Headlight. OEM Part Numbers: 81150-0R210 / 81110-0R210. Trim / Finish: Low Trim. Packing: 4 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126284757-toyota_light_no_53.jpg",
    "oemNumber": "81150-0R210 / 81110-0R210",
    "make": "TOYOTA",
    "model": "Wildlander",
    "yearRange": "2020",
    "position": "Front Left / Right",
    "condition": "OEM Replacement",
    "price": 65,
    "finish": "Low Trim",
    "tag": "OEM Headlight",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Wildlander",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2020",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81150-0R210 / 81110-0R210",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "OEM Replacement",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$65 USD",
        "order": 6
      },
      {
        "name": "Remark / Trim",
        "value": "Low Trim",
        "order": 7
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 8
      }
    ]
  },
  {
    "title": "Toyota Wildlander (2020) Headlight [OEM 81150-0R220]",
    "description": "Toyota Wildlander (2020) Headlight. OEM Part Numbers: 81150-0R220 / 81110-0R220. Trim / Finish: High Trim.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126284805-toyota_light_no_54.jpg",
    "oemNumber": "81150-0R220 / 81110-0R220",
    "make": "TOYOTA",
    "model": "Wildlander",
    "yearRange": "2020",
    "position": "Front Left / Right",
    "condition": "OEM Replacement",
    "price": 148,
    "finish": "High Trim",
    "tag": "OEM Headlight",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Wildlander",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2020",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81150-0R220 / 81110-0R220",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "OEM Replacement",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$148 USD",
        "order": 6
      },
      {
        "name": "Remark / Trim",
        "value": "High Trim",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Highlander (2010) Headlight [OEM 81170-0E090]",
    "description": "Toyota Highlander (2010) Headlight. Specification: Sub-assembly, Halogen. OEM Part Numbers: 81170-0E090 / 81130-0E070. Trim / Finish: White Base. Packing: 6 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126284852-toyota_light_no_55.jpg",
    "oemNumber": "81170-0E090 / 81130-0E070",
    "make": "TOYOTA",
    "model": "Highlander",
    "yearRange": "2010",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 31,
    "finish": "White Base",
    "tag": "Halogen",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Highlander",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2010",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-0E090 / 81130-0E070",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, Halogen",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$31 USD",
        "order": 6
      },
      {
        "name": "Remark / Trim",
        "value": "White Base",
        "order": 7
      },
      {
        "name": "QTY / BOX",
        "value": "6",
        "order": 8
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 9
      }
    ]
  },
  {
    "title": "Toyota Highlander (2010) Headlight [OEM 81170-0E100]",
    "description": "Toyota Highlander (2010) Headlight. Specification: Sub-assembly, Halogen. OEM Part Numbers: 81170-0E100 / 81130-0E080. Trim / Finish: Black Base. Packing: 6 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126284904-toyota_light_no_56.jpg",
    "oemNumber": "81170-0E100 / 81130-0E080",
    "make": "TOYOTA",
    "model": "Highlander",
    "yearRange": "2010",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 31,
    "finish": "Black Base",
    "tag": "Halogen",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Highlander",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2010",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-0E100 / 81130-0E080",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, Halogen",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$31 USD",
        "order": 6
      },
      {
        "name": "Remark / Trim",
        "value": "Black Base",
        "order": 7
      },
      {
        "name": "QTY / BOX",
        "value": "6",
        "order": 8
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 9
      }
    ]
  },
  {
    "title": "Toyota Highlander (2012) Headlight [OEM 81170-0E070]",
    "description": "Toyota Highlander (2012) Headlight. Specification: Sub-assembly, Halogen. OEM Part Numbers: 81170-0E070 / 81130-0E120. Packing: 6 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126284954-toyota_light_no_57.jpg",
    "oemNumber": "81170-0E070 / 81130-0E120",
    "make": "TOYOTA",
    "model": "Highlander",
    "yearRange": "2012",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 37,
    "finish": null,
    "tag": "Halogen",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Highlander",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2012",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-0E070 / 81130-0E120",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, Halogen",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$37 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "6",
        "order": 7
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 8
      }
    ]
  },
  {
    "title": "Toyota Highlander (2015) Headlight [OEM 81170-0E230]",
    "description": "Toyota Highlander (2015) Headlight. Specification: Sub-assembly, Halogen. OEM Part Numbers: 81170-0E230 / 81130-0E230. Trim / Finish: Low Trim. Packing: 2 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126285002-toyota_light_no_58.jpg",
    "oemNumber": "81170-0E230 / 81130-0E230",
    "make": "TOYOTA",
    "model": "Highlander",
    "yearRange": "2015",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 42,
    "finish": "Low Trim",
    "tag": "Halogen",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Highlander",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2015",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-0E230 / 81130-0E230",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, Halogen",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$42 USD",
        "order": 6
      },
      {
        "name": "Remark / Trim",
        "value": "Low Trim",
        "order": 7
      },
      {
        "name": "QTY / BOX",
        "value": "2",
        "order": 8
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 9
      }
    ]
  },
  {
    "title": "Toyota Highlander (2018) Headlight [OEM 81170-0E450]",
    "description": "Toyota Highlander (2018) Headlight. Specification: Sub-assembly, LED. OEM Part Numbers: 81170-0E450 / 81130-0E450. Trim / Finish: Low Trim. Packing: 2 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126285047-toyota_light_no_59.jpg",
    "oemNumber": "81170-0E450 / 81130-0E450",
    "make": "TOYOTA",
    "model": "Highlander",
    "yearRange": "2018",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 74,
    "finish": "Low Trim",
    "tag": "Full LED",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Highlander",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2018",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-0E450 / 81130-0E450",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, LED",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$74 USD",
        "order": 6
      },
      {
        "name": "Remark / Trim",
        "value": "Low Trim",
        "order": 7
      },
      {
        "name": "QTY / BOX",
        "value": "2",
        "order": 8
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 9
      }
    ]
  },
  {
    "title": "Toyota Corolla (2003-2008) Headlight [OEM 81170-02640]",
    "description": "Toyota Corolla (2003-2008) Headlight. Specification: Sub-assembly, Halogen. OEM Part Numbers: 81170-02640 / 81130-02640. Packing: 4 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126285144-toyota_light_no_60.jpg",
    "oemNumber": "81170-02640 / 81130-02640",
    "make": "TOYOTA",
    "model": "Corolla",
    "yearRange": "2003-2008",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 24,
    "finish": null,
    "tag": "Halogen",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Corolla",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2003-2008",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-02640 / 81130-02640",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, Halogen",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$24 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 7
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 8
      }
    ]
  },
  {
    "title": "Toyota Corolla (2010) Headlight [OEM 81170-YK010]",
    "description": "Toyota Corolla (2010) Headlight. Specification: Sub-assembly, Halogen. OEM Part Numbers: 81170-YK010 / 81130-YK010. Packing: 4 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126285190-toyota_light_no_61.jpg",
    "oemNumber": "81170-YK010 / 81130-YK010",
    "make": "TOYOTA",
    "model": "Corolla",
    "yearRange": "2010",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 28,
    "finish": null,
    "tag": "Halogen",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Corolla",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2010",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-YK010 / 81130-YK010",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, Halogen",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$28 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 7
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 8
      }
    ]
  },
  {
    "title": "Toyota Corolla (2006-2008) Headlight [OEM 81170-02610]",
    "description": "Toyota Corolla (2006-2008) Headlight. Specification: Sub-assembly, Halogen. OEM Part Numbers: 81170-02610 / 81130-02610. Packing: 6 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126285241-toyota_light_no_62.jpg",
    "oemNumber": "81170-02610 / 81130-02610",
    "make": "TOYOTA",
    "model": "Corolla",
    "yearRange": "2006-2008",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 24,
    "finish": null,
    "tag": "Halogen",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Corolla",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2006-2008",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-02610 / 81130-02610",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, Halogen",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$24 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "6",
        "order": 7
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 8
      }
    ]
  },
  {
    "title": "Toyota Corolla (2009-2010) Headlight [OEM 81170-02B31]",
    "description": "Toyota Corolla (2009-2010) Headlight. Specification: Sub-assembly, Halogen. OEM Part Numbers: 81170-02B31 / 81130-02B31. Trim / Finish: White Base. Packing: 6 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126285288-toyota_light_no_63.jpg",
    "oemNumber": "81170-02B31 / 81130-02B31",
    "make": "TOYOTA",
    "model": "Corolla",
    "yearRange": "2009-2010",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 23,
    "finish": "White Base",
    "tag": "Halogen",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Corolla",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2009-2010",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-02B31 / 81130-02B31",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, Halogen",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$23 USD",
        "order": 6
      },
      {
        "name": "Remark / Trim",
        "value": "White Base",
        "order": 7
      },
      {
        "name": "QTY / BOX",
        "value": "6",
        "order": 8
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 9
      }
    ]
  },
  {
    "title": "Toyota Corolla (2009-2010) Headlight [OEM 81170-02F91]",
    "description": "Toyota Corolla (2009-2010) Headlight. Specification: Sub-assembly, Halogen. OEM Part Numbers: 81170-02F91 / 81130-02F91. Trim / Finish: Black Base. Packing: 6 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126285340-toyota_light_no_64.jpg",
    "oemNumber": "81170-02F91 / 81130-02F91",
    "make": "TOYOTA",
    "model": "Corolla",
    "yearRange": "2009-2010",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 23,
    "finish": "Black Base",
    "tag": "Halogen",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Corolla",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2009-2010",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-02F91 / 81130-02F91",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, Halogen",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$23 USD",
        "order": 6
      },
      {
        "name": "Remark / Trim",
        "value": "Black Base",
        "order": 7
      },
      {
        "name": "QTY / BOX",
        "value": "6",
        "order": 8
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 9
      }
    ]
  },
  {
    "title": "Toyota Corolla (2014) Headlight [OEM 81170-02J00]",
    "description": "Toyota Corolla (2014) Headlight. Specification: Sub-assembly, Halogen. OEM Part Numbers: 81170-02J00 / 81130-02J00. Packing: 2 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126285385-toyota_light_no_65.jpg",
    "oemNumber": "81170-02J00 / 81130-02J00",
    "make": "TOYOTA",
    "model": "Corolla",
    "yearRange": "2014",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 35,
    "finish": null,
    "tag": "Halogen",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Corolla",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2014",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-02J00 / 81130-02J00",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, Halogen",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$35 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "2",
        "order": 7
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 8
      }
    ]
  },
  {
    "title": "Toyota Corolla (2014) Headlight [OEM 81170-02J10]",
    "description": "Toyota Corolla (2014) Headlight. Specification: Sub-assembly, LED. OEM Part Numbers: 81170-02J10 / 81130-02J10. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126285385-toyota_light_no_65.jpg",
    "oemNumber": "81170-02J10 / 81130-02J10",
    "make": "TOYOTA",
    "model": "Corolla",
    "yearRange": "2014",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 55,
    "finish": null,
    "tag": "Full LED",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Corolla",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2014",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-02J10 / 81130-02J10",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, LED",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$55 USD",
        "order": 6
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Corolla Hybrid (2016) Headlight [OEM 81150-02K10]",
    "description": "Toyota Corolla Hybrid (2016) Headlight. Specification: Full Assembly, Xenon. OEM Part Numbers: 81150-02K10 / 81110-02K10. Packing: 2 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126285430-toyota_light_no_67.jpg",
    "oemNumber": "81150-02K10 / 81110-02K10",
    "make": "TOYOTA",
    "model": "Corolla Hybrid",
    "yearRange": "2016",
    "position": "Front Left / Right",
    "condition": "OEM Full Assembly",
    "price": 56,
    "finish": null,
    "tag": "Bi-Xenon",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Corolla Hybrid",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2016",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81150-02K10 / 81110-02K10",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Full Assembly, Xenon",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$56 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "2",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Corolla Hybrid E+ (2019) Headlight [OEM 81150-YK050]",
    "description": "Toyota Corolla Hybrid E+ (2019) Headlight. Specification: Full Assembly, LED. OEM Part Numbers: 81150-YK050 / 81110-YK030. Trim / Finish: Dual Engine E+. Packing: 2 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126285471-toyota_light_no_68.jpg",
    "oemNumber": "81150-YK050 / 81110-YK030",
    "make": "TOYOTA",
    "model": "Corolla Hybrid E+",
    "yearRange": "2019",
    "position": "Front Left / Right",
    "condition": "OEM Full Assembly",
    "price": 120,
    "finish": "Dual Engine E+",
    "tag": "Full LED",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Corolla Hybrid E+",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2019",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81150-YK050 / 81110-YK030",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Full Assembly, LED",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$120 USD",
        "order": 6
      },
      {
        "name": "Remark / Trim",
        "value": "Dual Engine E+",
        "order": 7
      },
      {
        "name": "QTY / BOX",
        "value": "2",
        "order": 8
      }
    ]
  },
  {
    "title": "Toyota Corolla (2019-2020) Headlight [OEM 81170-02V70]",
    "description": "Toyota Corolla (2019-2020) Headlight. Specification: Integrated High & Low Beam, LED. OEM Part Numbers: 81170-02V70 / 81130-02V70. Packing: 6 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126285517-toyota_light_no_69.jpg",
    "oemNumber": "81170-02V70 / 81130-02V70",
    "make": "TOYOTA",
    "model": "Corolla",
    "yearRange": "2019-2020",
    "position": "Front Left / Right",
    "condition": "OEM Replacement",
    "price": 41,
    "finish": null,
    "tag": "Full LED",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Corolla",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2019-2020",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-02V70 / 81130-02V70",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Integrated High & Low Beam, LED",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$41 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "6",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Corolla (2019-2020) Headlight [OEM 81150-02V80]",
    "description": "Toyota Corolla (2019-2020) Headlight. Specification: Full Assembly, LED. OEM Part Numbers: 81150-02V80 / 81110-02V80. Packing: 4 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126285618-toyota_light_no_70.jpg",
    "oemNumber": "81150-02V80 / 81110-02V80",
    "make": "TOYOTA",
    "model": "Corolla",
    "yearRange": "2019-2020",
    "position": "Front Left / Right",
    "condition": "OEM Full Assembly",
    "price": 127,
    "finish": null,
    "tag": "Full LED",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Corolla",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2019-2020",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81150-02V80 / 81110-02V80",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Full Assembly, LED",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$127 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Corolla (2023) Headlight [OEM 81150-02W80]",
    "description": "Toyota Corolla (2023) Headlight. Specification: Full Assembly, LED. OEM Part Numbers: 81150-02W80 / 81110-02W80. Packing: 6 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126285666-toyota_light_no_71.jpg",
    "oemNumber": "81150-02W80 / 81110-02W80",
    "make": "TOYOTA",
    "model": "Corolla",
    "yearRange": "2023",
    "position": "Front Left / Right",
    "condition": "OEM Full Assembly",
    "price": 83,
    "finish": null,
    "tag": "Full LED",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Corolla",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2023",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81150-02W80 / 81110-02W80",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Full Assembly, LED",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$83 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "6",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Corolla Cross (2023) Headlight [OEM 81170-0A180]",
    "description": "Toyota Corolla Cross (2023) Headlight. Specification: Low Trim Sub- assembly,. OEM Part Numbers: 81170-0A180 / 81130-0A180. Packing: 2 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126285727-toyota_light_no_72.jpg",
    "oemNumber": "81170-0A180 / 81130-0A180",
    "make": "TOYOTA",
    "model": "Corolla Cross",
    "yearRange": "2023",
    "position": "Front Left / Right",
    "condition": "OEM Low Trim Assembly",
    "price": 102,
    "finish": null,
    "tag": "OEM Headlight",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Corolla Cross",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2023",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-0A180 / 81130-0A180",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Low Trim Sub- assembly,",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$102 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "2",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota REIZ (2010) Headlight [OEM 81170-0P070]",
    "description": "Toyota REIZ (2010) Headlight. Specification: Sub-assembly, Halogen. OEM Part Numbers: 81170-0P070 / 81130-0P070. Packing: 4 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126285774-toyota_light_no_73.jpg",
    "oemNumber": "81170-0P070 / 81130-0P070",
    "make": "TOYOTA",
    "model": "REIZ",
    "yearRange": "2010",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 37,
    "finish": null,
    "tag": "Halogen",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "REIZ",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2010",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81170-0P070 / 81130-0P070",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, Halogen",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$37 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 7
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 8
      }
    ]
  },
  {
    "title": "Toyota REIZ (2010) Headlight [OEM 81185-0P040]",
    "description": "Toyota REIZ (2010) Headlight. Specification: Sub-assembly, Xenon. OEM Part Numbers: 81185-0P040 / 81145-0P040. Packing: 4 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126285821-toyota_light_no_74.jpg",
    "oemNumber": "81185-0P040 / 81145-0P040",
    "make": "TOYOTA",
    "model": "REIZ",
    "yearRange": "2010",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": null,
    "finish": null,
    "tag": "Bi-Xenon",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "REIZ",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2010",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81185-0P040 / 81145-0P040",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, Xenon",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 6
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota IZON base model (2018-2020) Headlight [OEM 81150-F4111]",
    "description": "Toyota IZON base model (2018-2020) Headlight. Specification: Sub-assembly. OEM Part Numbers: 81150-F4111 / 81110-F4111. Packing: 2 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126285870-toyota_light_no_75.jpg",
    "oemNumber": "81150-F4111 / 81110-F4111",
    "make": "TOYOTA",
    "model": "IZON base model",
    "yearRange": "2018-2020",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 126,
    "finish": null,
    "tag": "OEM Headlight",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "IZON base model",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2018-2020",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81150-F4111 / 81110-F4111",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$126 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "2",
        "order": 7
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 8
      }
    ]
  },
  {
    "title": "Toyota C-HR base model (2018-2020) Headlight [OEM 81150-F4130]",
    "description": "Toyota C-HR base model (2018-2020) Headlight. Specification: Sub-assembly, LED. OEM Part Numbers: 81150-F4130 / 81110-F4130. Packing: 2 per box. Note: Sub-assembly excludes bulbs, wiring and LED drivers.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126285917-toyota_light_no_76.jpg",
    "oemNumber": "81150-F4130 / 81110-F4130",
    "make": "TOYOTA",
    "model": "C-HR base model",
    "yearRange": "2018-2020",
    "position": "Front Left / Right",
    "condition": "OEM Sub-Assembly",
    "price": 120,
    "finish": null,
    "tag": "Full LED",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "C-HR base model",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2018-2020",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81150-F4130 / 81110-F4130",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Sub-assembly, LED",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$120 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "2",
        "order": 7
      },
      {
        "name": "Package Note",
        "value": "Sub-assembly excludes bulbs, wiring and LED drivers",
        "order": 8
      }
    ]
  },
  {
    "title": "Toyota C-HR top version (2018-2021) Headlight [OEM 81150-F4140]",
    "description": "Toyota C-HR top version (2018-2021) Headlight. OEM Part Numbers: 81150-F4140 / 81110-F4140. Packing: 2 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126285917-toyota_light_no_76.jpg",
    "oemNumber": "81150-F4140 / 81110-F4140",
    "make": "TOYOTA",
    "model": "C-HR top version",
    "yearRange": "2018-2021",
    "position": "Front Left / Right",
    "condition": "OEM Replacement",
    "price": 203,
    "finish": null,
    "tag": "OEM Headlight",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "C-HR top version",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2018-2021",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81150-F4140 / 81110-F4140",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "OEM Replacement",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$203 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "2",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota BZ3 base model Headlight [OEM 81150-03020]",
    "description": "Toyota BZ3 base model Headlight. Specification: LED. OEM Part Numbers: 81150-03020 / 81110-03030. Packing: 2 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126285961-toyota_light_no_78.jpg",
    "oemNumber": "81150-03020 / 81110-03030",
    "make": "TOYOTA",
    "model": "BZ3 base model",
    "yearRange": null,
    "position": "Front Left / Right",
    "condition": "OEM Replacement",
    "price": 57,
    "finish": null,
    "tag": "Full LED",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "BZ3 base model",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "Standard",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81150-03020 / 81110-03030",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "LED",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$57 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "2",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Frontlander (2023) Headlight [OEM 81150-0A200]",
    "description": "Toyota Frontlander (2023) Headlight. OEM Part Numbers: 81150-0A200 / 81110-0A200. Packing: 2 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126286007-toyota_light_no_79.jpg",
    "oemNumber": "81150-0A200 / 81110-0A200",
    "make": "TOYOTA",
    "model": "Frontlander",
    "yearRange": "2023",
    "position": "Front Left / Right",
    "condition": "OEM Replacement",
    "price": 100,
    "finish": null,
    "tag": "OEM Headlight",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Frontlander",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2023",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "81150-0A200 / 81110-0A200",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "OEM Replacement",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Front Left / Right",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$100 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "2",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota PRADO (2014) Rear Tail Light [Ref #80]",
    "description": "Toyota PRADO (2014) Rear Tail Light. Specification: Full Assembly, LED. Packing: 6 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126286101-toyota_light_no_80.jpg",
    "oemNumber": null,
    "make": "TOYOTA",
    "model": "PRADO",
    "yearRange": "2014",
    "position": "Rear",
    "condition": "OEM Full Assembly",
    "price": 26,
    "finish": null,
    "tag": "Tail Light LED",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "PRADO",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2014",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "On Request",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Full Assembly, LED",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Rear",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$26 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "6",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota PRADO (2018) Rear Tail Light [Ref #81]",
    "description": "Toyota PRADO (2018) Rear Tail Light. Specification: Full Assembly, LED. Packing: 6 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126286147-toyota_light_no_81.jpg",
    "oemNumber": null,
    "make": "TOYOTA",
    "model": "PRADO",
    "yearRange": "2018",
    "position": "Rear",
    "condition": "OEM Full Assembly",
    "price": 33,
    "finish": null,
    "tag": "Tail Light LED",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "PRADO",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2018",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "On Request",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Full Assembly, LED",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Rear",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$33 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "6",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Land Cruiser (2016) Rear Tail Light [Ref #82]",
    "description": "Toyota Land Cruiser (2016) Rear Tail Light. Specification: Tail Light Full Assembly, LED. Packing: 4 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126286193-toyota_light_no_82.jpg",
    "oemNumber": null,
    "make": "TOYOTA",
    "model": "Land Cruiser",
    "yearRange": "2016",
    "position": "Rear",
    "condition": "OEM Full Assembly",
    "price": 31,
    "finish": null,
    "tag": "Tail Light LED",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Land Cruiser",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2016",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "On Request",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Tail Light Full Assembly, LED",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Rear",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$31 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "4",
        "order": 7
      }
    ]
  },
  {
    "title": "Toyota Land Cruiser (2016) Rear Flat Lamp [Ref #83]",
    "description": "Toyota Land Cruiser (2016) Rear Flat Lamp. Specification: Flat Lamp Full Assembly, LED. Packing: 8 per box.",
    "image": "https://minioapi.appadvent.in/i-mag/products/1796126286237-toyota_light_no_83.jpg",
    "oemNumber": null,
    "make": "TOYOTA",
    "model": "Land Cruiser",
    "yearRange": "2016",
    "position": "Rear",
    "condition": "OEM Full Assembly",
    "price": 20,
    "finish": null,
    "tag": "Flat Lamp LED",
    "specs": [
      {
        "name": "Brand / Make",
        "value": "TOYOTA",
        "order": 0
      },
      {
        "name": "Vehicle Model",
        "value": "Land Cruiser",
        "order": 1
      },
      {
        "name": "Model Years",
        "value": "2016",
        "order": 2
      },
      {
        "name": "OEM Part Numbers",
        "value": "On Request",
        "order": 3
      },
      {
        "name": "Specification",
        "value": "Flat Lamp Full Assembly, LED",
        "order": 4
      },
      {
        "name": "Installation Position",
        "value": "Rear",
        "order": 5
      },
      {
        "name": "FOB Ningbo Price",
        "value": "$20 USD",
        "order": 6
      },
      {
        "name": "QTY / BOX",
        "value": "8",
        "order": 7
      }
    ]
  }
];

export async function seedToyotaLights() {
  console.log("Starting Toyota Car Lights Seeding...");
  const categoryName = "Toyota Car Lights";
  const categoryDesc =
    "Original equipment and retrofit headlights, LED assemblies, and tail lamps for Toyota models including Land Cruiser, Prado, Camry, Corolla, Crown, Avalon, RAV4, Highlander, Vios, Levin, and C-HR.";
  const fallbackImg = TOYOTA_PRODUCTS[9]?.image || TOYOTA_PRODUCTS[0]?.image || null;

  const existingCat = await prisma.category.findUnique({ where: { name: categoryName } });
  const category = existingCat
    ? await prisma.category.update({
        where: { id: existingCat.id },
        data: { description: categoryDesc, image: fallbackImg || existingCat.image },
      })
    : await prisma.category.create({
        data: { name: categoryName, description: categoryDesc, image: fallbackImg },
      });

  for (const item of TOYOTA_PRODUCTS) {
    const { specs, ...prodData } = item;
    const existing = await prisma.product.findUnique({ where: { title: item.title } });
    if (existing) {
      await prisma.product.update({
        where: { id: existing.id },
        data: {
          ...prodData,
          categoryId: category.id,
          specifications: { deleteMany: {}, create: specs },
        },
      });
    } else {
      await prisma.product.create({
        data: {
          ...prodData,
          categoryId: category.id,
          specifications: { create: specs },
        },
      });
    }
  }

  console.log(`Successfully seeded ${TOYOTA_PRODUCTS.length} Toyota Car Lights products!`);
}

if (require.main === module) {
  seedToyotaLights()
    .catch((err) => {
      console.error("Toyota seeding error:", err);
      process.exit(1);
    })
    .finally(async () => {
      await prisma.$disconnect();
    });
}
