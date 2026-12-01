import {Box, Text, useInput} from 'ink';
import React, {useState} from 'react';
import {COLORS} from '../config/colors.js';
import {useIsTyping} from '../context/KeyPressActionContext.js';

export function TaskBox({
	visible,
	task,
	setTask,
}: {
	visible: boolean;
	task: string;
	setTask: (task: string | null) => void;
}) {
	if (!visible) {
		if (task) {
			return (
				<Box>
					<Text>Working on {task}</Text>
				</Box>
			);
		}

		return <Box height={1}></Box>;
	}

	return <TaskInputReal setTask={setTask} task={task} />;
}

function TaskInputReal({
	task,
	setTask,
}: {
	task: string;
	setTask: (task: string | null) => void;
}) {
	const [taskInput, setTaskInput] = useState(task);

	useIsTyping(true);

	useInput((input, key) => {
		if (key.return) {
			setTask(taskInput);
			return;
		}
		if (key.escape) {
			setTask(null);
			return;
		}
		if (key.delete) {
			setTaskInput(prev => prev.slice(0, -1));
			return;
		}
		setTaskInput(prev => prev + input);
	});

	return (
		<Box>
			<Text color={taskInput ? undefined : COLORS.DISABLED}>
				{taskInput ? taskInput + '_' : '> Enter your task...'}
			</Text>
		</Box>
	);
}
