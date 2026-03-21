import React, {Dispatch, SetStateAction, useState} from 'react';
import {type Timer, TimerSetup} from './TimerSetup.js';
import {Box} from 'ink';
import {FeaturesSetup} from './FeaturesSetup.js';

export function Setup({
	visible,
	timers,
	setTimers,
	timer,
	setTimer,
}: {
	visible: boolean;
	timers: Timer[];
	setTimers: Dispatch<SetStateAction<Timer[]>>;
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
				timers={timers}
				setTimers={setTimers}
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
