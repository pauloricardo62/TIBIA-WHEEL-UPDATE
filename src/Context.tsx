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

import React, { useEffect, useState } from 'react';
import { binaryToContext, contextToBinary, levelForRevelation, sum } from './utils';

export interface Context {
  level: number;
  vocation: Vocation;
  perks: Record<number, number>;
  revelation: number[];
  pointsMax: number;
  pointsLeft: number;

  setLevel: (level: number) => void;
  setVocation: (vocation: Vocation) => void;
  setCharacter: (level: number, vocation: Vocation) => void;
  setPerk: (id: number, value: number) => void;
  reset: () => void;
}

export const RootContext = React.createContext<Context>({
  level: -1,
  vocation: 'knight',
  perks: {},
  revelation: [],
  pointsMax: 0,
  pointsLeft: 0,

  setLevel() {},
  setVocation() {},
  setCharacter() {},
  setPerk() {},
  reset() {},
});

export const RootContextProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  let saved: any = {};
  try {
    saved = binaryToContext(location.hash.slice(1));
  } catch (e) {}
  const [ level, setLevel ] = useState<number>(saved.level ?? 0);
  const [ vocation, setVocation ] = useState<Vocation>(saved.vocation ?? 'knight');
  const [ perks, setPerks ] = useState<Record<number, number>>(saved.perks ?? {});

  const pointsMax = level - 50;
  const pointsLeft = pointsMax - sum(Object.values(perks));
  const revelation = new Array(4).fill(0).map((_, i) => levelForRevelation(perks, i));

  useEffect(() => {
    location.hash = contextToBinary({ level, vocation, perks });
  }, [ level, vocation, perks ]);

  return <RootContext.Provider value={{
    level,
    vocation,
    perks,
    revelation,
    pointsMax,
    pointsLeft,

    setLevel,
    setVocation(vocation) {
      setVocation(vocation);
      setPerks({});
    },

    setCharacter(level, vocation) {
      setLevel(level);
      setVocation(vocation);
      setPerks({});
    },

    setPerk(id: number, value: number) {
      setPerks((currentPerks) => ({
        ...currentPerks,
        [id]: value,
      }));
    },

    reset() {
      setPerks({});
    }
  }}>
    { children }
  </RootContext.Provider>
};