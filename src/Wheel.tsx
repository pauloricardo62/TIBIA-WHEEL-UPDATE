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

import styles from './Wheel.module.css';
import { corners } from './wheelCorners';
import data from '../data.yaml';
import { canReducePerk, cssVars, fillTemplate, iconCircle, iconSection, levelForRevelation, perkAvailable, perkIsAmount, perkIsTiered, progressForRevelation, sectionSum } from './utils';

const ROTATIONS: Record<Vocation, number> = {
  knight: 90,
  paladin: -90,
  sorcerer: 180,
  druid: 0,
};

function perkTooltip(perk: ConvictionPerk): string {
  if (!perk) {
    return '<not_defined>';
  }

  if (perkIsAmount(perk)) {
    return fillTemplate(perk.template, [ perk.amount ])
  } else if (perkIsTiered(perk)) {
    return `[${perk.name}]\nT1: ${perk.t1}\nT2: ${perk.t2}`;
  } else {
    return `[${perk.name}]\n${fillTemplate(perk.template, perk.params)}`;
  }
}

const CORNERS: (keyof typeof corners[0])[] = [ 'br', 'bl', 'tl', 'tr' ];

export const Wheel: React.FC = () => {
  const { vocation, perks, setPerk, pointsLeft } = useContext(RootContext);

  const progress: Record<string, number> = {};
  for (let i = 0; i < data.positions.length; i++) {
    const maxPoints = data.pointsPerCircle[iconCircle(i)];
    const available = perkAvailable(perks, i);
    
    progress[`perk-${i}-progress`] = available ? (perks[i] ?? 0) / maxPoints : -1;
  }
  
  const onPerkClick = (index: number) => (e: React.MouseEvent) => {
    e.preventDefault();
    
    if (!perkAvailable(perks, index)) {
      return;
    }
    const add = e.type === 'click';
    const maxPoints = data.pointsPerCircle[iconCircle(index)];
    const amount = e.ctrlKey ? 10 : e.shiftKey ? maxPoints : 1;
    
    if (!add && !canReducePerk(perks, index, amount)) {
      return;
    }
    const currentValue = perks[index] ?? 0;
    const newValue = Math.max(0, Math.min(maxPoints, currentValue + Math.min(amount * (add ? 1 : -1), pointsLeft)));

    setPerk(index, newValue);
  }

  return <section
    className={styles.wheel}
    style={cssVars({ rotation: `${ROTATIONS[vocation]}deg`, ...progress })}>
      { CORNERS.map((corner, index) => <div
        key={corner}
        className={styles[corner]}
        style={cssVars({
          perk: data.perks.revelation[vocation]?.[index],
          color: (index + 1) % 4,
          progress: progressForRevelation(perks, index),
        })}>
          <img src={corners[levelForRevelation(perks, index) as keyof typeof corners][corner]}/>
      </div>) }
    
      { data.positions.map(({ x, y, ...rest }, index) => <button
        key={`${x}-${y}`}
        style={cssVars({
          x, y,
          index: data.perks.conviction[vocation]?.[index],
          perk: data.dedication[data.perks.dedication[index]]?.icon,
          ...rest,
        })}
        disabled={!perkAvailable(perks, index)}
        title={perkTooltip(data.conviction[data.perks.conviction[vocation]?.[index]])}
        onClick={onPerkClick(index)}
        onContextMenu={onPerkClick(index)}/>) }
  </section>;
}