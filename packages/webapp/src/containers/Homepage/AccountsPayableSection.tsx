// @ts-nocheck
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Collapse, Icon } from '@blueprintjs/core';
import { setupChecklistItems } from '@/constants/homepageOptions';

function ChecklistItem({ item }) {
  const [isOpen, setIsOpen] = useState(false);

  const hasSteps = item.steps && item.steps.length > 0;

  return (
    <div className={`homepage-checklist__item ${isOpen ? 'is-open' : ''}`}>
      <button
        className="homepage-checklist__item-header"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="homepage-checklist__item-radio">
          <Icon icon="circle" size={14} />
        </span>
        <span className="homepage-checklist__item-title">{item.title}</span>
        <span className="homepage-checklist__item-chevron">
          <Icon icon={isOpen ? 'chevron-up' : 'chevron-down'} size={14} />
        </span>
      </button>

      <Collapse isOpen={isOpen}>
        <div className="homepage-checklist__item-body">
          {item.description && (
            <p className="homepage-checklist__item-description">
              {item.description}
            </p>
          )}

          {hasSteps ? (
            <div className="homepage-checklist__steps">
              {item.steps.map((step) => (
                <div key={step.number} className="homepage-checklist__step">
                  <span className="homepage-checklist__step-number">
                    {step.number}
                  </span>
                  <div className="homepage-checklist__step-content">
                    <span className="homepage-checklist__step-label">
                      {step.label}
                    </span>
                    {step.detail && (
                      <span className="homepage-checklist__step-detail">
                        {step.detail}
                      </span>
                    )}
                  </div>
                  {step.link && (
                    <Link to={step.link} className="homepage-checklist__step-btn">
                      {step.linkLabel || 'Go'}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          ) : (
            item.link && (
              <Link to={item.link} className="homepage-checklist__step-btn">
                {item.linkLabel || 'Go'}
              </Link>
            )
          )}
        </div>
      </Collapse>
    </div>
  );
}

export default function SetupChecklistSection() {
  return (
    <div className="homepage-checklist">
      <h3 className="homepage-checklist__title">SETUP CHECKLIST</h3>
      {setupChecklistItems.map((item) => (
        <ChecklistItem key={item.id} item={item} />
      ))}
    </div>
  );
}
