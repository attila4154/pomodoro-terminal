import React, {useContext, useEffect, useState} from 'react';
import {Box, Text} from 'ink';
import {
	featureType,
	useFeatureConfigContext,
} from '../../context/FeaturesContext.js';
import {KeyPressActionContext} from '../../context/KeyPressActionContext.js';
import {ColumnBox} from '../util/ColumnBox.js';
import {COLORS} from '../../config/colors.js';

export function FeaturesSetup({
	isFocused,
	setPrevFocus,
}: {
	isFocused: boolean;
	setPrevFocus: () => void;
}) {
	const [currentSelected, setCurrentSelected] = useState(0);

	const {featureConfig} = useFeatureConfigContext();
	const {register, unregister} = useContext(KeyPressActionContext);

	const max = Object.keys(featureConfig).length;

	useEffect(() => {
		register({
			key: ['downArrow', 'j', ['ctrl', 'n']],
			description: 'next',
			enabled: isFocused,
			visible: isFocused,
			order: 1,
			action: handleNextSelection,
		});

		register({
			key: ['upArrow', 'k', ['ctrl', 'p']],
			description: 'prev',
			enabled: isFocused,
			visible: isFocused,
			order: 2,
			action: handlePrevSelection,
		});

		return () => {
			unregister({description: 'prev'});
		};

		function handlePrevSelection() {
			setCurrentSelected(prev => {
				if (prev <= 0) {
					setPrevFocus();
					return 0;
				}
				return prev - 1;
			});
		}

		function handleNextSelection() {
			setCurrentSelected(prev => {
				return Math.min(max - 1, prev + 1);
			});
		}
	}, [isFocused]);

	if (!isFocused) {
		return (
			<ColumnBox>
				<Text dimColor>Features</Text>
				{Object.entries(featureConfig).map(([feature, toggled]) => (
					<Text dimColor key={feature}>
						[{toggled ? 'X' : ' '}] {feature}
					</Text>
				))}
			</ColumnBox>
		);
	}

	return (
		<Box flexDirection="column">
			<Text bold>Features</Text>
			{Object.entries(featureConfig).map(([feature, toggled], ind) => (
				<FeatureToggle
					// @ts-ignore
					feature={feature}
					toggled={toggled}
					selected={currentSelected === ind}
					key={feature}
				/>
			))}
		</Box>
	);
}

function FeatureToggle({
	feature,
	toggled,
	selected,
}: {
	feature: featureType;
	toggled: boolean;
	selected: boolean;
}) {
	const {register, unregister} = useContext(KeyPressActionContext);
	const {toggleFeature} = useFeatureConfigContext();

	useEffect(() => {
		register({
			key: ' ',
			description: 'toggle',
			enabled: selected,
			visible: selected,
			order: 3,
			action: () => toggleFeature(feature),
		});

		return () => unregister({description: 'toggle'});
	}, [selected]);

	return (
		<Text color={selected ? COLORS.SELECTED : undefined}>
			[{toggled ? 'X' : ' '}] {feature}
		</Text>
	);
}
