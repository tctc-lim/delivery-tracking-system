import { Delivery, Item, Profile } from '@/types';

export const mockItems: Item[] = [
    {
        id: '1',
        name: 'Laptop',
        weight: 2.5,
        color: 'Black',
        size: 'Medium',
        description: 'High-performance gaming laptop with RTX graphics',
        status: 'delivered'
    },
    {
        id: '2',
        name: 'Documents',
        weight: 0.5,
        color: 'White',
        size: 'Small',
        description: 'Important legal papers and contracts',
        status: 'delivered'
    },
    {
        id: '3',
        name: 'Package A',
        weight: 1.0,
        color: 'Brown',
        size: 'Large',
        description: 'Miscellaneous office supplies',
        status: 'pending'
    },
    {
        id: '4',
        name: 'Medical Supplies',
        weight: 3.2,
        color: 'Blue',
        size: 'Medium',
        description: 'Emergency medical equipment and medications',
        status: 'in-transit'
    },
    {
        id: '5',
        name: 'Electronics Bundle',
        weight: 4.8,
        color: 'Silver',
        size: 'Extra Large',
        description: 'Smartphones, tablets, and accessories',
        status: 'pending'
    },
    {
        id: '6',
        name: 'Clothing Package',
        weight: 2.1,
        color: 'Mixed',
        size: 'Medium',
        description: 'Seasonal clothing collection',
        status: 'in-transit'
    },
    {
        id: '7',
        name: 'Artwork',
        weight: 5.5,
        color: 'Various',
        size: 'Large',
        description: 'Framed paintings and sculptures',
        status: 'delivered'
    },
    {
        id: '8',
        name: 'Jewelry Box',
        weight: 0.8,
        color: 'Gold',
        size: 'Small',
        description: 'Expensive jewelry collection',
        status: 'delivered'
    },
    {
        id: '9',
        name: 'Books Collection',
        weight: 6.2,
        color: 'Mixed',
        size: 'Large',
        description: 'Rare book collection',
        status: 'delivered'
    },
    {
        id: '10',
        name: 'Sports Equipment',
        weight: 8.7,
        color: 'Red',
        size: 'Extra Large',
        description: 'Gym equipment and sports gear',
    },
    {
        id: '11',
        name: 'Perishable Goods',
        weight: 2.3,
        color: 'White',
        size: 'Medium',
        description: 'Refrigerated food items',
    },
    {
        id: '12',
        name: 'Industrial Parts',
        weight: 12.5,
        color: 'Grey',
        size: 'Extra Large',
        description: 'Heavy machinery components',
    },
    {
        id: '13',
        name: 'Musical Instruments',
        weight: 4.2,
        color: 'Brown',
        size: 'Large',
        description: 'Guitars and audio equipment',
    },
    {
        id: '14',
        name: 'Cosmetics',
        weight: 1.7,
        color: 'Pink',
        size: 'Small',
        description: 'Luxury beauty products',
    },
    {
        id: '15',
        name: 'Automotive Parts',
        weight: 7.8,
        color: 'Black',
        size: 'Large',
        description: 'Car engine components',
    }
];

export const mockProfiles: Profile[] = [
    {
        id: '1',
        name: 'John Doe',
        avatar_url: 'https://example.com/avatar1.jpg',
        email: 'john@example.com',
        role: 'agent',
        phone_number: '123-456-7890',
        gender: 'male',
        date_of_birth: new Date('1990-01-01'),
        age: 34,
        height: 180,
        created_at: new Date(),
        signature_url: 'https://example.com/agent_signature_1.jpg',
        documents_urls: ['https://example.com/agent_doc_1_1.pdf', 'https://example.com/agent_doc_1_2.pdf'],
        guarantors: [
            {
                name: 'Jane Doe',
                phone: '098-765-4321',
                signature_url: 'https://example.com/guarantor_signature_1_1.jpg',
                documents_urls: ['https://example.com/guarantor_doc_1_1_1.pdf', 'https://example.com/guarantor_doc_1_1_2.pdf']
            },
            {
                name: 'Bob Smith',
                phone: '111-222-3333',
                signature_url: 'https://example.com/guarantor_signature_1_2.jpg',
                documents_urls: ['https://example.com/guarantor_doc_1_2_1.pdf', 'https://example.com/guarantor_doc_1_2_2.pdf']
            },
            {
                name: 'Alice Johnson',
                phone: '444-555-6666',
                signature_url: 'https://example.com/guarantor_signature_1_3.jpg',
                documents_urls: ['https://example.com/guarantor_doc_1_3_1.pdf', 'https://example.com/guarantor_doc_1_3_2.pdf']
            }
        ]
    },
    {
        id: '2',
        name: 'Admin User',
        avatar_url: 'https://example.com/avatar2.jpg',
        email: 'admin@example.com',
        role: 'admin',
        phone_number: '111-222-3333',
        gender: 'female',
        date_of_birth: new Date('1985-05-15'),
        age: 39,
        height: 165,
        created_at: new Date(),
        signature_url: 'https://example.com/agent_signature_2.jpg',
        documents_urls: ['https://example.com/agent_doc_2_1.pdf', 'https://example.com/agent_doc_2_2.pdf'],
        guarantors: [
            {
                name: 'Guardian Admin',
                phone: '444-555-6666',
                signature_url: 'https://example.com/guarantor_signature_2_1.jpg',
                documents_urls: ['https://example.com/guarantor_doc_2_1_1.pdf', 'https://example.com/guarantor_doc_2_1_2.pdf']
            },
            {
                name: 'Eve Davis',
                phone: '777-888-9999',
                signature_url: 'https://example.com/guarantor_signature_2_2.jpg',
                documents_urls: ['https://example.com/guarantor_doc_2_2_1.pdf', 'https://example.com/guarantor_doc_2_2_2.pdf']
            },
            {
                name: 'Frank Miller',
                phone: '000-111-2222',
                signature_url: 'https://example.com/guarantor_signature_2_3.jpg',
                documents_urls: ['https://example.com/guarantor_doc_2_3_1.pdf', 'https://example.com/guarantor_doc_2_3_2.pdf']
            }
        ]
    },
    {
        id: '3',
        name: 'Sarah Wilson',
        avatar_url: 'https://example.com/avatar3.jpg',
        email: 'sarah@example.com',
        role: 'agent',
        phone_number: '555-123-4567',
        gender: 'female',
        date_of_birth: new Date('1992-08-22'),
        age: 31,
        height: 168,
        created_at: new Date(),
        signature_url: 'https://example.com/agent_signature_3.jpg',
        documents_urls: ['https://example.com/agent_doc_3_1.pdf', 'https://example.com/agent_doc_3_2.pdf'],
        guarantors: [
            {
                name: 'Michael Wilson',
                phone: '555-987-6543',
                signature_url: 'https://example.com/guarantor_signature_3_1.jpg',
                documents_urls: ['https://example.com/guarantor_doc_3_1_1.pdf', 'https://example.com/guarantor_doc_3_1_2.pdf']
            },
            {
                name: 'Grace Lee',
                phone: '333-444-5555',
                signature_url: 'https://example.com/guarantor_signature_3_2.jpg',
                documents_urls: ['https://example.com/guarantor_doc_3_2_1.pdf', 'https://example.com/guarantor_doc_3_2_2.pdf']
            },
            {
                name: 'Henry Taylor',
                phone: '666-777-8888',
                signature_url: 'https://example.com/guarantor_signature_3_3.jpg',
                documents_urls: ['https://example.com/guarantor_doc_3_3_1.pdf', 'https://example.com/guarantor_doc_3_3_2.pdf']
            }
        ]
    },
    {
        id: '4',
        name: 'Mike Johnson',
        avatar_url: 'https://example.com/avatar4.jpg',
        email: 'mike@example.com',
        role: 'agent',
        phone_number: '333-444-5555',
        gender: 'male',
        date_of_birth: new Date('1988-12-10'),
        age: 35,
        height: 182,
        created_at: new Date(),
        signature_url: 'https://example.com/agent_signature_4.jpg',
        documents_urls: ['https://example.com/agent_doc_4_1.pdf', 'https://example.com/agent_doc_4_2.pdf'],
        guarantors: [
            {
                name: 'Lisa Johnson',
                phone: '333-555-7777',
                signature_url: 'https://example.com/guarantor_signature_4_1.jpg',
                documents_urls: ['https://example.com/guarantor_doc_4_1_1.pdf', 'https://example.com/guarantor_doc_4_1_2.pdf']
            },
            {
                name: 'Ian Clark',
                phone: '999-000-1111',
                signature_url: 'https://example.com/guarantor_signature_4_2.jpg',
                documents_urls: ['https://example.com/guarantor_doc_4_2_1.pdf', 'https://example.com/guarantor_doc_4_2_2.pdf']
            },
            {
                name: 'Julia White',
                phone: '222-333-4444',
                signature_url: 'https://example.com/guarantor_signature_4_3.jpg',
                documents_urls: ['https://example.com/guarantor_doc_4_3_1.pdf', 'https://example.com/guarantor_doc_4_3_2.pdf']
            }
        ]
    },
    {
        id: '5',
        name: 'Emily Chen',
        avatar_url: 'https://example.com/avatar5.jpg',
        email: 'emily@example.com',
        role: 'admin',
        phone_number: '777-888-9999',
        gender: 'female',
        date_of_birth: new Date('1995-03-15'),
        age: 29,
        height: 160,
        created_at: new Date(),
        signature_url: 'https://example.com/agent_signature_5.jpg',
        documents_urls: ['https://example.com/agent_doc_5_1.pdf', 'https://example.com/agent_doc_5_2.pdf'],
        guarantors: [
            {
                name: 'David Chen',
                phone: '777-999-1111',
                signature_url: 'https://example.com/guarantor_signature_5_1.jpg',
                documents_urls: ['https://example.com/guarantor_doc_5_1_1.pdf', 'https://example.com/guarantor_doc_5_1_2.pdf']
            },
            {
                name: 'Kevin Brown',
                phone: '555-666-7777',
                signature_url: 'https://example.com/guarantor_signature_5_2.jpg',
                documents_urls: ['https://example.com/guarantor_doc_5_2_1.pdf', 'https://example.com/guarantor_doc_5_2_2.pdf']
            },
            {
                name: 'Laura Martinez',
                phone: '888-999-0000',
                signature_url: 'https://example.com/guarantor_signature_5_3.jpg',
                documents_urls: ['https://example.com/guarantor_doc_5_3_1.pdf', 'https://example.com/guarantor_doc_5_3_2.pdf']
            }
        ]
    },
    {
        id: '6',
        name: 'David Brown',
        avatar_url: 'https://example.com/avatar6.jpg',
        email: 'david@example.com',
        role: 'agent',
        phone_number: '222-333-4444',
        gender: 'male',
        date_of_birth: new Date('1991-07-30'),
        age: 32,
        height: 178,
        created_at: new Date(),
        signature_url: 'https://example.com/agent_signature_6.jpg',
        documents_urls: ['https://example.com/agent_doc_6_1.pdf', 'https://example.com/agent_doc_6_2.pdf'],
        guarantors: [
            {
                name: 'Amy Brown',
                phone: '222-444-6666',
                signature_url: 'https://example.com/guarantor_signature_6_1.jpg',
                documents_urls: ['https://example.com/guarantor_doc_6_1_1.pdf', 'https://example.com/guarantor_doc_6_1_2.pdf']
            },
            {
                name: 'Mark Davis',
                phone: '111-222-3333',
                signature_url: 'https://example.com/guarantor_signature_6_2.jpg',
                documents_urls: ['https://example.com/guarantor_doc_6_2_1.pdf', 'https://example.com/guarantor_doc_6_2_2.pdf']
            },
            {
                name: 'Nancy Wilson',
                phone: '444-555-6666',
                signature_url: 'https://example.com/guarantor_signature_6_3.jpg',
                documents_urls: ['https://example.com/guarantor_doc_6_3_1.pdf', 'https://example.com/guarantor_doc_6_3_2.pdf']
            }
        ]
    },
    {
        id: '7',
        name: 'Lisa Garcia',
        avatar_url: 'https://example.com/avatar7.jpg',
        email: 'lisa@example.com',
        role: 'agent',
        phone_number: '888-999-0000',
        gender: 'female',
        date_of_birth: new Date('1993-11-20'),
        age: 30,
        height: 165,
        created_at: new Date(),
        signature_url: 'https://example.com/agent_signature_7.jpg',
        documents_urls: ['https://example.com/agent_doc_7_1.pdf', 'https://example.com/agent_doc_7_2.pdf'],
        guarantors: [
            {
                name: 'Carlos Garcia',
                phone: '888-000-2222',
                signature_url: 'https://example.com/guarantor_signature_7_1.jpg',
                documents_urls: ['https://example.com/guarantor_doc_7_1_1.pdf', 'https://example.com/guarantor_doc_7_1_2.pdf']
            },
            {
                name: 'Oscar Lee',
                phone: '777-888-9999',
                signature_url: 'https://example.com/guarantor_signature_7_2.jpg',
                documents_urls: ['https://example.com/guarantor_doc_7_2_1.pdf', 'https://example.com/guarantor_doc_7_2_2.pdf']
            },
            {
                name: 'Paula Taylor',
                phone: '000-111-2222',
                signature_url: 'https://example.com/guarantor_signature_7_3.jpg',
                documents_urls: ['https://example.com/guarantor_doc_7_3_1.pdf', 'https://example.com/guarantor_doc_7_3_2.pdf']
            }
        ]
    },
    {
        id: '8',
        name: 'Robert Kim',
        avatar_url: 'https://example.com/avatar8.jpg',
        email: 'robert@example.com',
        role: 'admin',
        phone_number: '444-555-6666',
        gender: 'male',
        date_of_birth: new Date('1987-06-08'),
        age: 36,
        height: 175,
        created_at: new Date(),
        signature_url: 'https://example.com/agent_signature_8.jpg',
        documents_urls: ['https://example.com/agent_doc_8_1.pdf', 'https://example.com/agent_doc_8_2.pdf'],
        guarantors: [
            {
                name: 'Susan Kim',
                phone: '444-666-8888',
                signature_url: 'https://example.com/guarantor_signature_8_1.jpg',
                documents_urls: ['https://example.com/guarantor_doc_8_1_1.pdf', 'https://example.com/guarantor_doc_8_1_2.pdf']
            },
            {
                name: 'Quincy Adams',
                phone: '333-444-5555',
                signature_url: 'https://example.com/guarantor_signature_8_2.jpg',
                documents_urls: ['https://example.com/guarantor_doc_8_2_1.pdf', 'https://example.com/guarantor_doc_8_2_2.pdf']
            },
            {
                name: 'Rachel Green',
                phone: '666-777-8888',
                signature_url: 'https://example.com/guarantor_signature_8_3.jpg',
                documents_urls: ['https://example.com/guarantor_doc_8_3_1.pdf', 'https://example.com/guarantor_doc_8_3_2.pdf']
            }
        ]
    }
];

export const mockDeliveries: Delivery[] = [
    {
        id: '1',
        item_name: 'Laptop',
        item_id: '1',
        weight: 2.5,
        delivered: false,
        agent_id: '1',
        agent_name: 'John Doe',
        start_date: new Date('2023-10-01'),
        expected_delivery_date: new Date('2023-10-05'),
        delivery_location: 'New York, NY',
        comments: 'Handle with care - fragile electronics',
        status: 'In Transit',
        created_at: new Date(),
        updates: [
            { timestamp: new Date('2023-10-01T10:00:00'), location: 'Warehouse', comment: 'Picked up' },
            { timestamp: new Date('2023-10-02T12:00:00'), location: 'En route to NY', comment: 'In transit' },
            { timestamp: new Date('2023-10-03T15:30:00'), location: 'Distribution Center', comment: 'Sorted for delivery' },
        ],
    },
    {
        id: '2',
        item_name: 'Documents',
        item_id: '2',
        weight: 0.5,
        delivered: true,
        agent_id: '1',
        agent_name: 'John Doe',
        start_date: new Date('2023-09-20'),
        expected_delivery_date: new Date('2023-09-22'),
        delivery_location: 'Los Angeles, CA',
        comments: 'Time-sensitive legal documents',
        status: 'Completed',
        created_at: new Date(),
        updates: [
            { timestamp: new Date('2023-09-20T09:15:00'), location: 'Main Office', comment: 'Package received' },
            { timestamp: new Date('2023-09-21T14:20:00'), location: 'In transit', comment: 'Left distribution center' },
            { timestamp: new Date('2023-09-22T10:45:00'), location: 'Los Angeles', comment: 'Out for delivery' },
            { timestamp: new Date('2023-09-22T15:30:00'), location: 'Client Office', comment: 'Successfully delivered' },
        ],
    },
    {
        id: '3',
        item_name: 'Package A',
        item_id: '3',
        weight: 1.0,
        delivered: false,
        agent_id: '1',
        agent_name: 'John Doe',
        start_date: new Date('2023-10-03'),
        expected_delivery_date: new Date('2023-10-07'),
        delivery_location: 'Chicago, IL',
        comments: 'Fragile contents - handle gently',
        status: 'Pending',
        created_at: new Date(),
        updates: [],
    },
    {
        id: '4',
        item_name: 'Medical Supplies',
        item_id: '4',
        weight: 3.2,
        delivered: false,
        agent_id: '3',
        agent_name: 'Sarah Wilson',
        start_date: new Date('2023-10-04'),
        expected_delivery_date: new Date('2023-10-06'),
        delivery_location: 'Boston, MA',
        comments: 'URGENT - Medical emergency supplies',
        status: 'In Transit',
        created_at: new Date(),
        updates: [
            { timestamp: new Date('2023-10-04T08:00:00'), location: 'Medical Center', comment: 'Emergency pickup' },
            { timestamp: new Date('2023-10-04T12:30:00'), location: 'Airport', comment: 'Loaded onto flight' },
        ],
    },
    {
        id: '5',
        item_name: 'Electronics Bundle',
        item_id: '5',
        weight: 4.8,
        delivered: true,
        agent_id: '4',
        agent_name: 'Mike Johnson',
        start_date: new Date('2023-09-25'),
        expected_delivery_date: new Date('2023-09-28'),
        delivery_location: 'Seattle, WA',
        comments: 'High-value electronics - signature required',
        status: 'Completed',
        created_at: new Date(),
        updates: [
            { timestamp: new Date('2023-09-25T11:00:00'), location: 'Warehouse', comment: 'Package secured' },
            { timestamp: new Date('2023-09-26T09:30:00'), location: 'In transit', comment: 'Left warehouse' },
            { timestamp: new Date('2023-09-27T14:15:00'), location: 'Seattle Distribution', comment: 'Arrived at local facility' },
            { timestamp: new Date('2023-09-28T10:45:00'), location: 'Seattle', comment: 'Out for delivery' },
            { timestamp: new Date('2023-09-28T16:20:00'), location: 'Client Address', comment: 'Delivered with signature' },
        ],
    },
    {
        id: '6',
        item_name: 'Clothing Package',
        item_id: '6',
        weight: 2.1,
        delivered: false,
        agent_id: '6',
        agent_name: 'David Brown',
        start_date: new Date('2023-10-05'),
        expected_delivery_date: new Date('2023-10-10'),
        delivery_location: 'Miami, FL',
        comments: 'Seasonal clothing collection',
        status: 'In Transit',
        created_at: new Date(),
        updates: [
            { timestamp: new Date('2023-10-05T09:00:00'), location: 'Fashion Outlet', comment: 'Order received' },
        ],
    },
    {
        id: '7',
        item_name: 'Artwork',
        item_id: '7',
        weight: 5.5,
        delivered: false,
        agent_id: '7',
        agent_name: 'Lisa Garcia',
        start_date: new Date('2023-10-02'),
        expected_delivery_date: new Date('2023-10-08'),
        delivery_location: 'San Francisco, CA',
        comments: 'Valuable artwork - extreme care required',
        status: 'In Transit',
        created_at: new Date(),
        updates: [
            { timestamp: new Date('2023-10-02T10:30:00'), location: 'Art Gallery', comment: 'Special handling initiated' },
            { timestamp: new Date('2023-10-03T14:00:00'), location: 'Climate-controlled truck', comment: 'In transit with temperature control' },
        ],
    },
    {
        id: '8',
        item_name: 'Jewelry Box',
        item_id: '8',
        weight: 0.8,
        delivered: true,
        agent_id: '3',
        agent_name: 'Sarah Wilson',
        start_date: new Date('2023-09-28'),
        expected_delivery_date: new Date('2023-09-30'),
        delivery_location: 'Las Vegas, NV',
        comments: 'EXTREMELY VALUABLE - armed escort required',
        status: 'Completed',
        created_at: new Date(),
        updates: [
            { timestamp: new Date('2023-09-28T08:00:00'), location: 'Secure Vault', comment: 'Under security escort' },
            { timestamp: new Date('2023-09-29T12:00:00'), location: 'In transit', comment: 'Secure transport vehicle' },
            { timestamp: new Date('2023-09-30T10:00:00'), location: 'Las Vegas', comment: 'Arrived at destination' },
            { timestamp: new Date('2023-09-30T14:30:00'), location: 'Jewelry Store', comment: 'Delivered with security protocol' },
        ],
    },
    {
        id: '9',
        item_name: 'Books Collection',
        item_id: '9',
        weight: 6.2,
        delivered: false,
        agent_id: '4',
        agent_name: 'Mike Johnson',
        start_date: new Date('2023-10-06'),
        expected_delivery_date: new Date('2023-10-12'),
        delivery_location: 'Portland, OR',
        comments: 'Rare book collection - keep dry',
        status: 'Pending',
        created_at: new Date(),
        updates: [],
    },
    {
        id: '10',
        item_name: 'Sports Equipment',
        item_id: '10',
        weight: 8.7,
        delivered: false,
        agent_id: '6',
        agent_name: 'David Brown',
        start_date: new Date('2023-10-04'),
        expected_delivery_date: new Date('2023-10-09'),
        delivery_location: 'Denver, CO',
        comments: 'Heavy equipment - use lift gate',
        status: 'In Transit',
        created_at: new Date(),
        updates: [
            { timestamp: new Date('2023-10-04T11:00:00'), location: 'Sports Complex', comment: 'Loaded with special equipment' },
            { timestamp: new Date('2023-10-05T09:30:00'), location: 'Highway Transport', comment: 'En route to Denver' },
        ],
    },
    {
        id: '11',
        item_name: 'Perishable Goods',
        item_id: '11',
        weight: 2.3,
        delivered: true,
        agent_id: '7',
        agent_name: 'Lisa Garcia',
        start_date: new Date('2023-10-03'),
        expected_delivery_date: new Date('2023-10-04'),
        delivery_location: 'Austin, TX',
        comments: 'REFRIGERATED - maintain 2-8°C',
        status: 'Completed',
        created_at: new Date(),
        updates: [
            { timestamp: new Date('2023-10-03T06:00:00'), location: 'Food Distribution', comment: 'Loaded into refrigerated truck' },
            { timestamp: new Date('2023-10-03T12:00:00'), location: 'In transit', comment: 'Temperature monitored' },
            { timestamp: new Date('2023-10-04T08:30:00'), location: 'Austin', comment: 'Out for delivery' },
            { timestamp: new Date('2023-10-04T11:45:00'), location: 'Restaurant', comment: 'Delivered - temperature verified' },
        ],
    },
    {
        id: '12',
        item_name: 'Industrial Parts',
        item_id: '12',
        weight: 12.5,
        delivered: false,
        agent_id: '4',
        agent_name: 'Mike Johnson',
        start_date: new Date('2023-10-05'),
        expected_delivery_date: new Date('2023-10-11'),
        delivery_location: 'Detroit, MI',
        comments: 'Heavy machinery parts - forklift required',
        status: 'In Transit',
        created_at: new Date(),
        updates: [
            { timestamp: new Date('2023-10-05T13:00:00'), location: 'Factory', comment: 'Scheduled for special transport' },
        ],
    },
    {
        id: '13',
        item_name: 'Musical Instruments',
        item_id: '13',
        weight: 4.2,
        delivered: false,
        agent_id: '3',
        agent_name: 'Sarah Wilson',
        start_date: new Date('2023-10-07'),
        expected_delivery_date: new Date('2023-10-14'),
        delivery_location: 'Nashville, TN',
        comments: 'Fragile musical instruments - handle with extreme care',
        status: 'Pending',
        created_at: new Date(),
        updates: [],
    },
    {
        id: '14',
        item_name: 'Cosmetics',
        item_id: '14',
        weight: 1.7,
        delivered: true,
        agent_id: '7',
        agent_name: 'Lisa Garcia',
        start_date: new Date('2023-09-29'),
        expected_delivery_date: new Date('2023-10-02'),
        delivery_location: 'Phoenix, AZ',
        comments: 'Luxury cosmetics - avoid extreme temperatures',
        status: 'Completed',
        created_at: new Date(),
        updates: [
            { timestamp: new Date('2023-09-29T10:00:00'), location: 'Beauty Warehouse', comment: 'Package prepared' },
            { timestamp: new Date('2023-09-30T14:00:00'), location: 'In transit', comment: 'Shipped via air' },
            { timestamp: new Date('2023-10-02T09:30:00'), location: 'Phoenix', comment: 'Out for delivery' },
            { timestamp: new Date('2023-10-02T15:20:00'), location: 'Department Store', comment: 'Delivered successfully' },
        ],
    },
    {
        id: '15',
        item_name: 'Automotive Parts',
        item_id: '15',
        weight: 7.8,
        delivered: false,
        agent_id: '6',
        agent_name: 'David Brown',
        start_date: new Date('2023-10-06'),
        expected_delivery_date: new Date('2023-10-13'),
        delivery_location: 'Dallas, TX',
        comments: 'Auto parts - urgent repair needed',
        status: 'In Transit',
        created_at: new Date(),
        updates: [
            { timestamp: new Date('2023-10-06T08:00:00'), location: 'Auto Parts Factory', comment: 'Emergency shipment' },
            { timestamp: new Date('2023-10-07T10:30:00'), location: 'Distribution Center', comment: 'Expedited processing' },
        ],
    }
];