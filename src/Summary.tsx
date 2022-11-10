/* 
 * This file is part of Tibia Wheel.
 * Copyright (c) 2022 Maciej Sopyło
 * 
 * Tibia Wheel is free software: you can redistribute it and/or modify  
 * it under the terms of the GNU General Public License as published by  
 * the Free Software Foundation, version 3.
 *
 * Tibia Wheel is distributed in the hope that it will be useful, but 
 * WITHOUT ANY WARRANTY; without even the implied warranty of 
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU 
 * General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License 
 * along with this program. If not, see <http://www.gnu.org/licenses/>.
 */

import React, { useContext } from 'react';
import { RootContext } from './Context';
import data from '../data.yaml';
import { iconCircle, perkIsFlat } from './utils';

import { PerkSummary } from './PerkSummary';

export const Summary: React.FC = () => {
  const {
    perks,
    reset,
    revelation,
    vocation,
    pointsMax,
    pointsLeft,
  } = useContext(RootContext);

  const dedicationSum: Record<number, number[]> = {};

  function addPerk(index: number, points: number) {
    const perk = data.dedication[index];
    const effect = (perkIsFlat(perk) ? perk.effect : perk.effect[vocation])?.map((v) => v * points);
    
    if (!dedicationSum[index]) {
      dedicationSum[index] = effect;
      return;
    }

    dedicationSum[index] = dedicationSum[index].map((v, i) => v + effect[i]);
  }

  const convictionSum: Record<string, number> = {};

  Object.entries(perks).forEach(([ key, points ]) => {
    const convictionIndex = data.perks.conviction[vocation]?.[+key];
    const dedicationIndex = data.perks.dedication[+key];

    if (dedicationIndex === 2) {
      addPerk(0, points);
      addPerk(1, points);
    } else {
      addPerk(dedicationIndex, points);
    }

    if (!convictionSum[convictionIndex]) {
      convictionSum[convictionIndex] = 0;
    }

    const circle = iconCircle(+key);

    convictionSum[convictionIndex] += points === data.pointsPerCircle[circle] ? 1 : 0;
  });

  const dedication = Object.entries(dedicationSum).filter(([, value ]) => value.some((v) => v > 0));
  const conviction = Object.entries(convictionSum).filter(([, value ]) => value > 0);
  const showRevelation = data.perks.revelation[vocation].some((idx, i) => revelation[i] > 0);

  return <>
    <section>
      <p>
        Used points: { pointsMax - pointsLeft }/{ Math.max(0, pointsMax) }
        <button
          style={{ float: 'right' }}
          onClick={reset}>
            reset
        </button>
      </p>
    </section>
    { dedication.length > 0 && <section>
      <span>Dedication perks:</span>
      <ul>
        { dedication.map(([ key, value ]) => <PerkSummary
            key={`dedication-${key}`}
            type="dedication"
            index={+key} value={value}/>)
        }
      </ul>
    </section> }
    { conviction.length > 0 && <section>
      <span>Conviction perks:</span>
      <ul>
        { conviction.map(([ key, value ]) => <PerkSummary
            key={`conviction-${key}`}
            type="conviction"
            index={+key}
            value={value}/>)
        }
      </ul>
    </section> }
    { showRevelation && <section>
      <span>Revelation perks:</span>
      <ul>
        { data.perks.revelation[vocation].sort().map((idx, i) => revelation[i] > 0 && <PerkSummary
          key={`revelation-${idx}`}
          type="revelation"
          index={+idx}
          value={revelation[i]}/>) }
      </ul>
    </section> }
  </>;
};