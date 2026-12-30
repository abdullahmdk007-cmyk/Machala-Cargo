/* Reference Constants & Sample Demo Seed Data (Pakistan B2B Freight) */
window.Machala = window.Machala || {};

Machala.CITIES = [
  'Karachi',
  'Lahore',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Hyderabad',
  'Gujranwala',
  'Sialkot',
  'Quetta',
  'Sukkur',
  'Bahawalpur',
  'Sahiwal',
  'Rahim Yar Khan'
];

Machala.VEHICLE_TYPES = [
  '20ft Container',
  '40ft Container',
  'Mazda (Closed Box)',
  'Mazda (Open Truck)',
  'Shehzore',
  '10-Wheeler Truck',
  'Flatbed Trailer',
  'Half-Body Truck',
  'Refrigerated Container',
  'Pickup / Loader'
];

Machala.EQUIPMENT_OPTIONS = [
  'Standard Enclosed',
  'Tarpaulin Cover',
  'Hydraulic Tail Lift',
  'Straps & Securing Chains',
  'GPS Device (Carrier Provided)',
  'Pallet Jack Required',
  'Forklift Loading Available',
  'Temperature Control'
];

Machala.BOOKING_STAGES = [
  'Confirmed',
  'Driver Assigned',
  'Picked Up',
  'In Transit',
  'Delivered',
  'Completed'
];

Machala.getSeedState = function () {
  var daysFromNow = function (days) {
    var d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString().slice(0, 10);
  };
  var hoursAgo = function (hrs) {
    var d = new Date();
    d.setHours(d.getHours() - hrs);
    return d.toISOString();
  };

  return {
    version: 1,
    sessionUserId: null,
    users: [
      {
        id: 'usr-ship-1',
        role: 'shipper',
        fullName: 'Bilal Ahmed (Demo)',
        companyName: 'Indus Textile Exports (Sample)',
        email: 'shipper@machalacargo.demo',
        phone: '+92 300 0000101',
        password: 'demo',
        city: 'Faisalabad',
        businessType: 'Textile Manufacturer & Exporter',
        address: 'Plot 14, Industrial Estate Phase II, Faisalabad',
        bio: 'Sample shipper profile demonstrating B2B textile and finished garment dispatch requirements across Pakistan.',
        profileStatus: 'Sample Profile (Manual check planned)',
        createdAt: hoursAgo(240)
      },
      {
        id: 'usr-ship-2',
        role: 'shipper',
        fullName: 'Sana Tariq (Demo)',
        companyName: 'Crescent Agri Foods (Sample)',
        email: 'foods@machalacargo.demo',
        phone: '+92 300 0000102',
        password: 'demo',
        city: 'Multan',
        businessType: 'Agricultural Wholesaler & Distributor',
        address: 'Bahawalpur Bypass Warehouse Zone, Multan',
        bio: 'Sample wholesale shipper dispatching packaged grains and dry food commodities to major urban hubs.',
        profileStatus: 'Sample Profile (Manual check planned)',
        createdAt: hoursAgo(180)
      },
      {
        id: 'usr-car-1',
        role: 'carrier',
        fullName: 'Imran Qureshi (Demo)',
        companyName: 'Chenab Freight Lines (Sample)',
        email: 'carrier@machalacargo.demo',
        phone: '+92 301 0000201',
        password: 'demo',
        city: 'Lahore',
        operatingRoutes: 'Lahore–Karachi, Faisalabad–Karachi, Lahore–Islamabad',
        vehicleTypes: ['40ft Container', '20ft Container', '10-Wheeler Truck'],
        vehicleCapacity: '15–30 Tons',
        contactInfo: 'Dispatch Desk: +92 301 0000201 (Placeholder)',
        bio: 'Sample transport company profile illustrating intercity containerized and heavy truck carriage along M-2, M-3, and N-5.',
        profileStatus: 'Sample Profile (Manual check planned)',
        vehicles: [
          { id: 'veh-1', name: '40ft High-Cube Container', type: '40ft Container', capacityTons: 28, equipment: 'Standard Enclosed, Straps & Securing Chains', regLabel: 'DEMO-LHR-401' },
          { id: 'veh-2', name: '20ft Standard Container', type: '20ft Container', capacityTons: 18, equipment: 'Standard Enclosed', regLabel: 'DEMO-LHR-204' },
          { id: 'veh-3', name: '10-Wheeler Cargo Truck', type: '10-Wheeler Truck', capacityTons: 22, equipment: 'Tarpaulin Cover, Straps & Securing Chains', regLabel: 'DEMO-FSD-119' }
        ],
        createdAt: hoursAgo(300)
      },
      {
        id: 'usr-car-2',
        role: 'carrier',
        fullName: 'Kamran Afridi (Demo)',
        companyName: 'Margalla Goods Transport (Sample)',
        email: 'margalla@machalacargo.demo',
        phone: '+92 333 0000202',
        password: 'demo',
        city: 'Rawalpindi',
        operatingRoutes: 'Islamabad–Lahore, Peshawar–Lahore, Rawalpindi–Multan',
        vehicleTypes: ['Mazda (Closed Box)', '20ft Container', 'Flatbed Trailer'],
        vehicleCapacity: '5–24 Tons',
        contactInfo: 'Booking Office: +92 333 0000202 (Placeholder)',
        bio: 'Sample carrier operator serving north-central trade corridors with enclosed Mazda and flatbed equipment.',
        profileStatus: 'Sample Profile (Manual check planned)',
        vehicles: [
          { id: 'veh-4', name: 'Mazda Closed Box 18ft', type: 'Mazda (Closed Box)', capacityTons: 8, equipment: 'Standard Enclosed', regLabel: 'DEMO-RWP-312' },
          { id: 'veh-5', name: 'Flatbed Trailer 40ft', type: 'Flatbed Trailer', capacityTons: 24, equipment: 'Straps & Securing Chains', regLabel: 'DEMO-ISB-510' }
        ],
        createdAt: hoursAgo(260)
      },
      {
        id: 'usr-car-3',
        role: 'carrier',
        fullName: 'Zeeshan Memon (Demo)',
        companyName: 'PortQasim Haulage (Sample)',
        email: 'portqasim@machalacargo.demo',
        phone: '+92 321 0000203',
        password: 'demo',
        city: 'Karachi',
        operatingRoutes: 'Karachi–Hyderabad, Karachi–Multan, Karachi–Lahore, Karachi–Quetta',
        vehicleTypes: ['40ft Container', 'Refrigerated Container', 'Mazda (Open Truck)'],
        vehicleCapacity: '6–30 Tons',
        contactInfo: 'Port Gate Desk: +92 321 0000203 (Placeholder)',
        bio: 'Sample southern corridor carrier offering dry container, reefer, and port-to-inland distribution services.',
        profileStatus: 'Sample Profile (Manual check planned)',
        vehicles: [
          { id: 'veh-6', name: '40ft Container Carrier', type: '40ft Container', capacityTons: 30, equipment: 'Standard Enclosed, Straps & Securing Chains', regLabel: 'DEMO-KHI-882' },
          { id: 'veh-7', name: 'Reefer Unit 20ft', type: 'Refrigerated Container', capacityTons: 14, equipment: 'Temperature Control', regLabel: 'DEMO-KHI-118' }
        ],
        createdAt: hoursAgo(210)
      }
    ],

    loads: [
      {
        id: 'LD-1001',
        shipperId: 'usr-ship-1',
        title: 'Export Cotton Yarn Bales — Port Dispatch',
        description: 'Palletized combed cotton yarn bales packed in moisture-resistant export wrapping. Loading dock with forklift available at factory gate.',
        pickupCity: 'Faisalabad',
        pickupAddress: 'Industrial Estate Phase II, Gate 3',
        deliveryCity: 'Karachi',
        deliveryAddress: 'Port Qasim Export Terminal Staging Yard',
        weightTons: 22,
        dimensions: '40ft FCL equivalent (24 standard pallets)',
        vehicleType: '40ft Container',
        equipment: 'Standard Enclosed, Straps & Securing Chains',
        pickupDate: daysFromNow(3),
        expectedDeliveryDate: daysFromNow(6),
        instructions: 'Driver must carry CNIC and vehicle registration copy for port staging entry. Keep seal intact.',
        attachmentName: 'packing-list-sample.pdf (Sample metadata)',
        status: 'Open',
        acceptedOfferId: null,
        bookingId: null,
        postedAt: hoursAgo(14),
        isSample: true
      },
      {
        id: 'LD-1002',
        shipperId: 'usr-ship-1',
        title: 'Finished Garment Cartons — Retail Hub',
        description: '180 sealed corrugated cartons of stitched apparel requiring clean, dry enclosed transport with careful stacking.',
        pickupCity: 'Faisalabad',
        pickupAddress: 'Sargodha Road Distribution Annex',
        deliveryCity: 'Islamabad',
        deliveryAddress: 'I-9 Industrial Area Wholesale Depot',
        weightTons: 6.5,
        dimensions: '18ft × 7ft × 7ft stack footprint',
        vehicleType: 'Mazda (Closed Box)',
        equipment: 'Standard Enclosed',
        pickupDate: daysFromNow(2),
        expectedDeliveryDate: daysFromNow(3),
        instructions: 'Call warehouse coordinator 2 hours prior to arrival. Avoid double-stacking fragile master cartons.',
        attachmentName: '',
        status: 'Open',
        acceptedOfferId: null,
        bookingId: null,
        postedAt: hoursAgo(9),
        isSample: true
      },
      {
        id: 'LD-1003',
        shipperId: 'usr-ship-2',
        title: 'Packaged Rice & Pulses Pallets',
        description: 'Bulk commercial bags of basmati rice and lentils on wrapped wooden pallets destined for retail distribution warehouses.',
        pickupCity: 'Multan',
        pickupAddress: 'Bahawalpur Bypass Warehouse Block B',
        deliveryCity: 'Lahore',
        deliveryAddress: 'Sundar Industrial Estate Distribution Park',
        weightTons: 18,
        dimensions: '18 pallets (1.2m × 1.0m each)',
        vehicleType: '10-Wheeler Truck',
        equipment: 'Tarpaulin Cover, Straps & Securing Chains',
        pickupDate: daysFromNow(4),
        expectedDeliveryDate: daysFromNow(5),
        instructions: 'Weather-tight double tarpaulin required to protect dry food stock.',
        attachmentName: '',
        status: 'Open',
        acceptedOfferId: null,
        bookingId: null,
        postedAt: hoursAgo(22),
        isSample: true
      },
      {
        id: 'LD-1004',
        shipperId: 'usr-ship-1',
        title: 'Industrial Loom Spare Parts',
        description: 'Crated textile machinery spares and calibrated steel rollers requiring flatbed securing chains.',
        pickupCity: 'Karachi',
        pickupAddress: 'SITE Industrial Area, Warehouse 9',
        deliveryCity: 'Faisalabad',
        deliveryAddress: 'Khurrianwala Mill Complex',
        weightTons: 14,
        dimensions: '4 wooden crates (2.4m × 1.6m × 1.4m)',
        vehicleType: 'Flatbed Trailer',
        equipment: 'Straps & Securing Chains',
        pickupDate: daysFromNow(-2),
        expectedDeliveryDate: daysFromNow(1),
        instructions: 'Crane unloading available at destination. Confirm arrival 4 hours before reaching mill gate.',
        attachmentName: 'machinery-crate-note.pdf (Sample metadata)',
        status: 'Booked',
        acceptedOfferId: 'OF-2004',
        bookingId: 'BK-3001',
        postedAt: hoursAgo(72),
        isSample: true
      },
      {
        id: 'LD-1005',
        shipperId: 'usr-ship-1',
        title: 'Dyed Fabric Rolls — Northern Dispatch',
        description: 'Wrapped woven fabric rolls transported for apparel manufacturing units in Peshawar industrial zone.',
        pickupCity: 'Lahore',
        pickupAddress: 'Quaid-e-Azam Industrial Estate, Kot Lakhpat',
        deliveryCity: 'Peshawar',
        deliveryAddress: 'Hayatabad Industrial Estate Phase III',
        weightTons: 12,
        dimensions: '20ft enclosed volume',
        vehicleType: '20ft Container',
        equipment: 'Standard Enclosed',
        pickupDate: daysFromNow(-10),
        expectedDeliveryDate: daysFromNow(-8),
        instructions: 'Standard daytime delivery between 9:00 AM and 6:00 PM.',
        attachmentName: '',
        status: 'Completed',
        acceptedOfferId: 'OF-2005',
        bookingId: 'BK-3002',
        postedAt: hoursAgo(260),
        isSample: true
      }
    ],

    offers: [
      {
        id: 'OF-2001',
        loadId: 'LD-1001',
        carrierId: 'usr-car-1',
        pricePkr: 245000,
        vehicleType: '40ft Container',
        availableCapacity: '28 Tons',
        estPickupTime: daysFromNow(3) + ' 09:00',
        estDeliveryTime: daysFromNow(6) + ' 14:00',
        serviceDetails: 'Sealed 40ft container with dual securing straps and two experienced motorway drivers for steady transit.',
        status: 'Pending',
        createdAt: hoursAgo(10)
      },
      {
        id: 'OF-2002',
        loadId: 'LD-1001',
        carrierId: 'usr-car-3',
        pricePkr: 232000,
        vehicleType: '40ft Container',
        availableCapacity: '30 Tons',
        estPickupTime: daysFromNow(3) + ' 11:30',
        estDeliveryTime: daysFromNow(6) + ' 18:00',
        serviceDetails: 'Direct Port Qasim drop coordination familiar with terminal staging requirements.',
        status: 'Pending',
        createdAt: hoursAgo(7)
      },
      {
        id: 'OF-2003',
        loadId: 'LD-1002',
        carrierId: 'usr-car-2',
        pricePkr: 78000,
        vehicleType: 'Mazda (Closed Box)',
        availableCapacity: '8 Tons',
        estPickupTime: daysFromNow(2) + ' 08:30',
        estDeliveryTime: daysFromNow(3) + ' 12:00',
        serviceDetails: 'Clean enclosed Mazda box dedicated exclusively to this apparel shipment; no partial co-loading.',
        status: 'Pending',
        createdAt: hoursAgo(5)
      },
      {
        id: 'OF-2004',
        loadId: 'LD-1004',
        carrierId: 'usr-car-1',
        pricePkr: 198000,
        vehicleType: 'Flatbed Trailer',
        availableCapacity: '24 Tons',
        estPickupTime: daysFromNow(-2) + ' 10:00',
        estDeliveryTime: daysFromNow(1) + ' 15:00',
        serviceDetails: 'Heavy-duty chain tie-downs included for crated loom equipment.',
        status: 'Accepted',
        createdAt: hoursAgo(65)
      },
      {
        id: 'OF-2005',
        loadId: 'LD-1005',
        carrierId: 'usr-car-2',
        pricePkr: 135000,
        vehicleType: '20ft Container',
        availableCapacity: '18 Tons',
        estPickupTime: daysFromNow(-10) + ' 09:00',
        estDeliveryTime: daysFromNow(-8) + ' 17:00',
        serviceDetails: 'Direct Lahore–Peshawar M-1/M-2 corridor haul with sealed doors.',
        status: 'Accepted',
        createdAt: hoursAgo(248)
      }
    ],

    bookings: [
      {
        id: 'BK-3001',
        loadId: 'LD-1004',
        offerId: 'OF-2004',
        shipperId: 'usr-ship-1',
        carrierId: 'usr-car-1',
        agreedPricePkr: 198000,
        vehicleType: 'Flatbed Trailer',
        status: 'In Transit',
        createdAt: hoursAgo(58),
        updatedAt: hoursAgo(8),
        documents: [
          { id: 'doc-1', name: 'Bilty / Consignment Note (Sample)', ref: 'BLT-DEMO-3001', addedBy: 'carrier', addedAt: hoursAgo(40) }
        ],
        timeline: [
          { stage: 'Confirmed', at: hoursAgo(58), note: 'Shipper accepted carrier offer OF-2004.' },
          { stage: 'Driver Assigned', at: hoursAgo(48), note: 'Sample truck DEMO-FSD-119 assigned.' },
          { stage: 'Picked Up', at: hoursAgo(38), note: 'Crates loaded and chained at SITE Karachi.' },
          { stage: 'In Transit', at: hoursAgo(8), note: 'Manual carrier status update: departed Sukkur checkpoint.' }
        ]
      },
      {
        id: 'BK-3002',
        loadId: 'LD-1005',
        offerId: 'OF-2005',
        shipperId: 'usr-ship-1',
        carrierId: 'usr-car-2',
        agreedPricePkr: 135000,
        vehicleType: '20ft Container',
        status: 'Completed',
        createdAt: hoursAgo(240),
        updatedAt: hoursAgo(180),
        documents: [
          { id: 'doc-2', name: 'Signed Proof of Delivery (Sample)', ref: 'POD-DEMO-3002', addedBy: 'carrier', addedAt: hoursAgo(184) }
        ],
        timeline: [
          { stage: 'Confirmed', at: hoursAgo(240), note: 'Shipper accepted carrier offer OF-2005.' },
          { stage: 'Driver Assigned', at: hoursAgo(230), note: 'Vehicle assigned for Kot Lakhpat pickup.' },
          { stage: 'Picked Up', at: hoursAgo(220), note: 'Container sealed at shipper warehouse.' },
          { stage: 'In Transit', at: hoursAgo(205), note: 'Manual update: en route via M-2 / M-1.' },
          { stage: 'Delivered', at: hoursAgo(184), note: 'Cargo unloaded at Hayatabad facility.' },
          { stage: 'Completed', at: hoursAgo(180), note: 'Booking marked completed by shipper.' }
        ]
      }
    ],

    messages: [
      {
        id: 'msg-1',
        threadKey: 'LD-1001:usr-ship-1:usr-car-1',
        loadId: 'LD-1001',
        shipperId: 'usr-ship-1',
        carrierId: 'usr-car-1',
        senderId: 'usr-car-1',
        body: 'Hello, we have a 40ft container positioned near Faisalabad. Does your loading bay handle rear dock-level pallets?',
        createdAt: hoursAgo(9)
      },
      {
        id: 'msg-2',
        threadKey: 'LD-1001:usr-ship-1:usr-car-1',
        loadId: 'LD-1001',
        shipperId: 'usr-ship-1',
        carrierId: 'usr-car-1',
        senderId: 'usr-ship-1',
        body: 'Yes, Gate 3 has dock-level loading and a forklift operator on shift from 8 AM to 6 PM.',
        createdAt: hoursAgo(8)
      },
      {
        id: 'msg-3',
        threadKey: 'BK-3001:usr-ship-1:usr-car-1',
        loadId: 'LD-1004',
        bookingId: 'BK-3001',
        shipperId: 'usr-ship-1',
        carrierId: 'usr-car-1',
        senderId: 'usr-car-1',
        body: 'Status note: crated machinery is secured with chain binders and has passed the Sukkur toll checkpoint.',
        createdAt: hoursAgo(8)
      }
    ],

    reviews: [],

    notifications: [
      {
        id: 'ntf-1',
        userId: 'usr-ship-1',
        title: 'New offer on LD-1001',
        body: 'Chenab Freight Lines (Sample) submitted PKR 245,000 for Export Cotton Yarn Bales.',
        type: 'offer',
        read: false,
        target: 'offers',
        createdAt: hoursAgo(10)
      },
      {
        id: 'ntf-2',
        userId: 'usr-ship-1',
        title: 'New offer on LD-1001',
        body: 'PortQasim Haulage (Sample) submitted PKR 232,000 for Export Cotton Yarn Bales.',
        type: 'offer',
        read: false,
        target: 'offers',
        createdAt: hoursAgo(7)
      },
      {
        id: 'ntf-3',
        userId: 'usr-ship-1',
        title: 'Shipment status update (BK-3001)',
        body: 'Booking BK-3001 manually updated to In Transit by carrier.',
        type: 'status',
        read: true,
        target: 'bookings',
        createdAt: hoursAgo(8)
      },
      {
        id: 'ntf-4',
        userId: 'usr-car-1',
        title: 'Booking confirmed (BK-3001)',
        body: 'Your offer of PKR 198,000 on LD-1004 was accepted by Indus Textile Exports (Sample).',
        type: 'booking',
        read: false,
        target: 'bookings',
        createdAt: hoursAgo(58)
      },
      {
        id: 'ntf-5',
        userId: 'usr-car-1',
        title: 'New message on LD-1001',
        body: 'Indus Textile Exports (Sample) replied regarding Gate 3 dock-level loading.',
        type: 'message',
        read: false,
        target: 'messages',
        createdAt: hoursAgo(8)
      }
    ],

    contactSubmissions: []
  };
};
