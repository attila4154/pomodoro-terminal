import React, {Dispatch, SetStateAction, useState} from 'react';
import {type Timer, TimerSetup} from './TimerSetup.js';
import {Box} from 'ink';
import {FeaturesSetup} from './FeaturesSetup.js';

export function Setup({
	visible,
	timer,
	setTimer,
}: {
	visible: boolean;
	timer: Timer;
	setTimer: Dispatch<SetStateAction<Timer>>;
}) {
	const [focusedSection, setFocusedSection] = useState('timer');

	if (!visible) {
		return null;
	}

	return (
		<Box flexDirection="column" gap={1}>
			<TimerSetup
				isFocused={focusedSection === 'timer'}
				setNextFocus={() => setFocusedSection('features')}
				timer={timer}
				setTimer={setTimer}
			/>
			<FeaturesSetup
				isFocused={focusedSection === 'features'}
				setPrevFocus={() => setFocusedSection('timer')}
			/>
		</Box>
	);
}
