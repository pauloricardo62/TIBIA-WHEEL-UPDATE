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

import React from 'react';

import { PerkIcon } from './PerkIcon';

import data from '../data.yaml';
import styles from './PerkSummary.module.css';
import { fillTemplate, perkIsAmount, perkIsSpecial, perkIsTiered } from './utils';

interface Props {
  type: 'dedication' | 'conviction' | 'revelation';
  index: number;
  value: any;
}

export const PerkSummary: React.FC<Props> = (props) => {
  const { type, index } = props;

  return <li className={`${styles.perk} ${styles[type]}`}>
    <PerkIcon type={type} icon={index}/>
    { type === 'dedication' && <DedicationPerkSummary { ...props }/> }
    { type === 'conviction' && <ConvictionPerkSummary { ...props }/> }
    { type === 'revelation' && <RevelationPerkSummary { ...props }/> }
  </li>;
};

const DedicationPerkSummary: React.FC<Props> = ({ index, value }) => {
  const perk = data.dedication[index];

  return <>
    <h2>{ fillTemplate(perk.template, value) }</h2>
  </>;
};

const ConvictionPerkSummary: React.FC<Props> = ({ index, value }) => {
  const perk = data.conviction[index];

  return <>
    <h2 className={!perkIsAmount(perk) ? styles.special : ''}>
      { perkIsAmount(perk) ? fillTemplate(perk.template, [ perk.amount * value ]) : perk.name }
    </h2>
    { perkIsSpecial(perk) && <pre>
      { fillTemplate(perk.template, perk.params) }
    </pre> }
    { perkIsTiered(perk) && <pre>
      <span className={`${styles.tier1} ${styles[value >= 1 ? 'active' : 'inactive']}`}>{ perk.t1 }</span>
      <span className={`${styles.tier2} ${styles[value >= 2 ? 'active' : 'inactive']}`}>{ perk.t2 }</span>
    </pre> }
  </>;
} ;

const RevelationPerkSummary: React.FC<Props> = ({ index, value }) => {
  const perk = data.revelation[index];
  
  return <>
    <h2>{perk.name} {new Array(value).fill('I').join('')}</h2>
    <pre>
      { value > 0 && fillTemplate(perk.template, perk.tiers[value - 1]) }
    </pre>
  </>;
};
