import { globalStyles } from '@/styles/Global-styles';
import { Text, type TextProps } from 'react-native';

interface Props extends TextProps {
    variant?: 'h1' | 'h2'
}

const ThemeText = ({ children, variant = 'h1', ...rest }: Props) => {
    return <Text style={[
        { color: 'white', fontFamily: 'SpaceMono-Regular' },
        variant === 'h1' && globalStyles.mainResult,
        variant === 'h2' && globalStyles.subResoult,
    ]}
        numberOfLines={1}
        adjustsFontSizeToFit
        {...rest}>
        {children}</Text>
};

export default ThemeText;