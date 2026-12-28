import { View, Text, Pressable } from 'react-native'
import { CategoryType } from '@/types/index';
import { Image } from 'expo-image'
import { Card } from '../ui/card';

const blurhash =
  "|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[";

interface CategoryProps extends CategoryType {
    select : number;
    handleSelect : (id:number)=>void;
}

const IMG_URL = process.env.EXPO_PUBLIC_IMG_URL

export default function Category({id,name,image,handleSelect,select}:CategoryProps) {
  return (
    <Pressable onPress={() => handleSelect(id)}>
      <Card className="items-center gap-2 border-0 bg-transparent shadow-none">
        <Image
          style={[
            { width: 56, height: 56, borderRadius: 28 },
            select === id && {
              borderColor: "orange",
              borderWidth: 2,
            },
          ]}
          source={IMG_URL + image}
          placeholder={{ blurhash }}
          contentFit="cover"
          transition={1000}
        />
        <Text>{name}</Text>
      </Card>
    </Pressable>
  );
}