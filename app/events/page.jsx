import React from 'react';
import '../globals.css';
import './Events.css';

export const metadata = {
  title: "Events",
};

function Events() {
  // Placeholder data for events
  const events = [
    /*{
      id: 1,
      image: '/events-farmstand-blueberry.jpg',
      date: 'July 31, 2026',
      time: '9:00 AM',
      title: 'Farmstand - Blueberry',
      description: 'Weekly farmstand including fresh baked goods, jams, and fresh flower bouquets! Blueberry week!',
      link: './farmstand',
      linkText: 'Farmstand Details'
    {
      id: 2,
      image: '/events-farmstand-peach.jpg',
      date: 'August 14, 2026',
      time: '9:00 AM',
      title: 'Farmstand - Peach',
      description: 'Weekly farmstand including fresh baked goods, jams, and fresh flower bouquets! Peach week!',
      link: './farmstand',
      linkText: 'Farmstand Details'
    },
    {
      id: 3,
      image: '/bulk-baking-1.jpg',
      date: 'August 28, 2026',
      time: '9:00 AM',
      title: 'Farmstand - "State Fair"',
      description: 'Weekly farmstand including fresh baked goods, jams, and fresh flower bouquets! State Fair theme week!',
      link: './farmstand',
      linkText: 'Farmstand Details'
    },

    {
      id: 5,
      image: '/events-porchpickup.jpg',
      date: 'September 25, 2026',
      time: '9:00 AM',
      title: 'Porch Pickup',
      description: 'Order in advance and pick up fresh baked goods from my porch.',
      link: '#',
      linkText: 'Coming Soon'
    },*/
    /*{
      id: 1,
      image: '/events-porchpickup-oct.jpg',
      date: 'October 30, 2026',
      time: '9:00 AM',
      title: 'Porch Pickup - Pumpkin',
      description: 'Order in advance and pick up fresh baked goods from my porch.',
      link: 'https://form.jotform.com/262878492731066',
      linkText: 'Order Here'
    },*/
      /*id: 2,
      image: '/events-porchpickup-nov.jpg',
      date: 'November 25, 2026',
      time: '9:00 AM',
      title: 'Thanksgiving Porch Pickup',
      description: 'Order in advance and pick up fresh baked goods from my porch.',
      link: '#',
      linkText: 'Ordering Closed'
    },
    {
      id: 3,
      image: '/events-porchpickup-novsbs.jpg',
      date: 'November 28, 2026',
      time: '9:00 AM',
      title: 'Small Business Saturday',
      description: 'Celebrate Small Business Saturday by shopping local from home!',
      link: 'https://madeonmanning.square.site/',
      linkText: 'Order Here'
    } */
     {
      id: 3,
      image: '/events-mom-logo.jpg',
      date: 'On-Going',
      time: 'Online',
      title: 'Shop Made on Manning',
      description: 'Browse and purchase some of our items that are available throughout the year! Orders are generally available within 24 hours of purchase.',
      link: 'https://madeonmanning.square.site/',
      linkText: 'Shop Here'
    },
    {
      id: 4,
      image: '/events-porchpickup-deccookies.jpg',
      date: 'December 11, 2026',
      time: '9:00 AM',
      title: 'Cookie Box Pickup',
      description: 'Whether you are hosting a holiday gathering, gifting to friends and neighbors, or just treating your own family, these boxes are packed with handcrafted seasonal favorites.',
      link: 'https://docs.google.com/forms/d/e/1FAIpQLSdIi9K0BKECQ9f_arif9UYa-ESkEKBjo-j4BY4BTnVl3vz4Nw/viewform',
      linkText: 'Order Here'
    },
    {
      id: 5,
      image: '/events-porchpickup-deccookies.jpg',
      date: 'December 21, 2026',
      time: '9:00 AM',
      title: 'Cookie Box Pickup',
      description: 'Whether you are hosting a holiday gathering, gifting to friends and neighbors, or just treating your own family, these boxes are packed with handcrafted seasonal favorites.',
      link: 'https://docs.google.com/forms/d/e/1FAIpQLSdIi9K0BKECQ9f_arif9UYa-ESkEKBjo-j4BY4BTnVl3vz4Nw/viewform',
      linkText: 'Order Here'
    },
    {
      id: 6,
      image: '/events-porchpickup.jpg',
      date: 'December 24, 2026',
      time: '9:00 AM',
      title: 'Cinnamon Roll Pickup',
      description: 'Order in advance and pick up fresh-baked cinnamona rolls for your holiday event(s).',
      link: '#',
      linkText: 'Coming Soon'
    },
    /*{
      id: 4,
      image: '/events-flowers.jpg',
      date: 'September 13, 2025',
      time: '9:00 AM - 11:00 AM',
      title: 'Backyard Bouquet Building',
      description: 'Come to my backyard to build your own bouquet using our end of summer blooms. Follow link below to sign up. Space is limited.',
      link: '#',
      linkText: 'Sign Up'
    },*/
    /*{
      id: 5,
      image: '/events-mm.jpg',
      date: 'October 24, 2025',
      time: '10:00 AM - 6:00 PM',
      title: 'Makers Market',
      description: 'Join us for a celebration of local artisans and unique crafts. Discover handmade goods, delicious food, and more.',
      link: './makers-market',
      linkText: 'More Details'
    },
    {
      id: 6,
      image: '/events-mm.jpg',
      date: 'October 25, 2025',
      time: '9:00 AM - 4:00 PM',
      title: 'Makers Market',
      description: 'Join us for a celebration of local artisans and unique crafts. Discover handmade goods, delicious food, and more.',
      link: './makers-market',
      linkText: 'More Details'
    }*/
  ];

  return (
    <div className="page-section events-page">
      <h1 className="page-title">Upcoming Events</h1>
      <div className="events-container">
        {events.map(event => (
          <div key={event.id} className="event-card">
            <img src={event.image} alt={event.title} className="event-image" />
            <div className="event-info">
              <h3 className="event-title">{event.title}</h3>
              <p className="event-date-time">{event.date} | {event.time}</p>
              <p className="event-description" dangerouslySetInnerHTML={{ __html: event.description }}></p>
              <a href={event.link} className={`cta-button ${event.link === '#' || event.link === '' ? 'disabled' : ''}`}>{event.linkText}</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Events;
