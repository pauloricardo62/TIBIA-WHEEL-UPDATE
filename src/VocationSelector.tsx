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

import React, { KeyboardEvent, useContext } from 'react';
import { RootContext } from './Context';

import styles from './VocationSelector.module.css';

const VOCATIONS: Vocation[] = [ 'knight', 'druid', 'paladin', 'sorcerer' ]

export const VocationSelector: React.FC = () => {
  const { vocation, setVocation, level, setLevel } = useContext(RootContext);

  function active(toCheck: string): string {
    return vocation === toCheck ? styles.active : '';
  }

  function onLevelChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    if (value === '') {
      setLevel(0);
      return;
    }

    const intValue = parseInt(value);
    if (value === intValue.toString() && intValue > 0) {
      setLevel(intValue);
    }
  }

  return <>
    <div className={styles.vocationSelector}>
      { VOCATIONS.map((vocation) => <button
        key={vocation}
        className={active(vocation)}
        onClick={() => setVocation(vocation)}>
          { vocation }
      </button>) }
    </div>
    <input placeholder="level" value={level || ''} onChange={onLevelChange}/>
  </>;
}
