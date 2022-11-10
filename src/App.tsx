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
import { CharacterSearch } from './CharacterSearch';
import { RootContextProvider } from './Context';
import { Wheel } from './Wheel';

import styles from './App.module.css';
import { VocationSelector } from './VocationSelector';
import { Summary } from './Summary';

export const App: React.FC = () => {
  return <main className={styles.app}>
    <RootContextProvider>
      <aside>
        <section>
          <CharacterSearch />
          <VocationSelector />
        </section>
        <Summary />
      </aside>
      <Wheel/>
    </RootContextProvider>
    <footer>
      <p style={{ color: 'orange' }}>
        ⚠️ BETA VERSION, DATA BASED ON WIKI, SECOND-HAND TEST SERVER REPORTS, FORUM POSTS AND VIDEOS FROM 11/09/2022 ⚠️
      </p>
      <p>
        This webiste is not affiliated with CipSoft GmbH in any way.
        All images &copy; CipSoft GmbH.
      </p>
      <p>
        The code is licensed under GPLv3. <a href="https://gitlab.com/klhio/tibia-wheel" target="_blank" rel="nofollow noopener">Git repository with code</a>. Issues/MRs welcome :)
      </p>
    </footer>
  </main>;
};