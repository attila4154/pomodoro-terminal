import React, {Dispatch, SetStateAction} from 'react';
import {type Timer, TimerSetup} from './TimerSetup.js';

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
	return (
		<TimerSetup
			visible={visible}
			timers={timers}
			setTimers={setTimers}
			timer={timer}
			setTimer={setTimer}
		/>
	);
}
