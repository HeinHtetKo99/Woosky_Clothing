import { Text } from 'react-native'
import { HStack } from '../ui/hstack';

type TitleProps = {
    text : string;
    actionText : string
}

const Title = ({ text, actionText }: TitleProps) => {
  return (
    <HStack className='w-full items-center justify-between'>
      <Text>{text}</Text>
      <Text className='text-gray-500'>{actionText}</Text>
    </HStack>
  );
};

export default Title