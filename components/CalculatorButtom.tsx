import { Pressable, Text } from 'react-native';

import * as Haptics from 'expo-haptics';

import { Colors } from '@/constants/theme';
import { globalStyles } from '@/styles/Global-styles';

interface Props {
    label: string;
    color?: string;
    blackText?: boolean;
    doubleSize?: boolean;
    onPress: () => void;
}

const CalculatorButtom = ({
    label,
    color = Colors.darkGray,
    blackText = false,
    doubleSize = false,
    onPress }: Props) => {

    return (
        <Pressable style={({ pressed }) => ({
            ...globalStyles.button,
            backgroundColor: color,
            opacity: pressed ? 0.8 : 1,
            width: doubleSize ? 180 : 80,
        })}
            onPress={() => {
                //console.log('Botón presionado');
                Haptics.selectionAsync();
                onPress();
            }}
        >
            <Text style={{
                ...globalStyles.buttonText,
                color: blackText ? 'black' : 'white',
            }}>
                {label}
            </Text>
        </Pressable>
    )
}

export default CalculatorButtom