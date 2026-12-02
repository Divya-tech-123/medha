import React from 'react';
import { branchesData } from '../../data/schoolData';

/**
 * FacilityDetailsStrip
 * Clean architectural information strip displaying verified details
 * for the currently selected facility (purpose, resources, campus).
 * No fabricated capacities, dimensions, or technical claims.
 */
const FacilityDetailsStrip = ({ facility, facilityIndex }) => {
  if (!facility) return null;

  const campusName =
    branchesData.campuses[0]?.name || 'Medha International School — Nizampet Campus';
  const indexLabel = String(facilityIndex + 1).padStart(2, '0');

  return (
    <div className="fac-details-strip" aria-live="polite">
      <div className="container">
        <div className="fac-details-header">
          <span className="fac-section-kicker">
            THE SMALL THINGS MATTER — {indexLabel}
          </span>
          <h3 className="fac-details-title">{facility.name}</h3>
        </div>

        <div className="fac-details-grid">
          <div className="fac-detail-cell">
            <span className="fac-cell-label">SPACE PURPOSE</span>
            <p className="fac-cell-body">{facility.fullDesc}</p>
          </div>

          <div className="fac-detail-cell">
            <span className="fac-cell-label">VERIFIED RESOURCES &amp; PROVISIONS</span>
            <ul className="fac-resource-list">
              {facility.features.map((item) => (
                <li key={item} className="fac-resource-item">
                  <span className="fac-resource-dash" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="fac-detail-cell">
            <span className="fac-cell-label">CAMPUS AVAILABILITY</span>
            <p className="fac-cell-campus">{campusName}</p>
            <p className="fac-cell-note">
              Available for inspection during scheduled campus discovery tours.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacilityDetailsStrip;
