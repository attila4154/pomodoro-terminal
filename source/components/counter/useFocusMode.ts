import { useEffect, useRef } from "react";
import { FEATURES } from "../../config/features.js";
import * as terminal from '../../util/terminal.js';

export function useFocusMode({
	isRunning,
	isFocus,
}: {
	isRunning: boolean;
	isFocus: boolean;
}) {
	const isFocusModeRef = useRef(false);

	useEffect(() => {
		if (!FEATURES.FOCUS_MODE_TOGGLE) return;

		const shouldBeFocusMode = isRunning && isFocus;

		const timeout = setTimeout(async () => {
			if (shouldBeFocusMode && !isFocusModeRef.current) {
				if (await terminal.runEnableFocusShortcut()) {
					isFocusModeRef.current = true;
				}
			} else if (!shouldBeFocusMode && isFocusModeRef.current) {
				if (await terminal.runDisableFocusShortcut()) {
					isFocusModeRef.current = false;
				}
			}
		}, 0);

		return () => clearTimeout(timeout);
	}, [isRunning, isFocus]);
}
