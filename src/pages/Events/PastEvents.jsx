

import React from 'react';
import './PastEvents.css';

const PastEvents = () => {
  const events = [
    {
      id: 1,
      title: "Climate-Resilient-Water-and-Hydropower-Infrastructure-29-30-Jan",
      date: "29-30 January 2026",
      brief: "View",
      hasLink: true
    },
    {
      id: 2,
      title: "7th International Conference on Dam Safety 2025 – New Delhi, India",
      date: "20th & 21st March 2025",
      brief: "",
      hasLink: false
    },
    {
      id: 3,
      title: "INTERNATIONAL CONFERENCE ON: HYDROPOWER AND DAMS DEVELOPMENT",
      date: "7-9th April 2022",
      brief: "",
      hasLink: false
    },
    {
      id: 4,
      title: "INTERNATIONAL DAM SAFETY CONFERENCE-2022",
      date: "10-12th October 2022",
      brief: "",
      hasLink: false
    },
    {
      id: 5,
      title: "ICOLD Symposium on Sustainable Development of Dams & River Basins and APG Symposium & Workshops",
      date: "24-27 February 2021",
      brief: "",
      hasLink: false
    }
  ];

  return (
    <div className="past-events-container">
      <div className="past-events-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="past-events-title">Past Events</h1>
        </div>
      </div>

      <div className="past-events-content">
        <div className="events-table-container">
          <table className="events-table">
            <thead>
              <tr>
                <th>S.N.</th>
                <th>Events</th>
                <th>Dates</th>
                <th>Brief</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event) => (
                <tr key={event.id}>
                  <td className="sn-column">{event.id}</td>
                  <td className="event-title">{event.title}</td>
                  <td className="event-date">{event.date}</td>
                  <td>
                    {event.hasLink && event.brief ? (
                      <a href="\forthcoming-events" className="view-link">{event.brief}</a>
                    ) : (
                      event.brief
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

       

      </div>
    </div>
  );
};

export default PastEvents;