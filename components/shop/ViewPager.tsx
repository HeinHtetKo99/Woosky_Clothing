import React from "react";
import { Image } from "expo-image";
import {
  Platform,
  ScrollView,
  StyleSheet,
  View,
  Dimensions,
  Animated,
} from "react-native";

const p1 = require("@/data/shop/pager1.png");
const p2 = require("@/data/shop/pager2.png");
const p3 = require("@/data/shop/pager3.png");
const p4 = require("@/data/shop/pager4.png");

const sample = [
  { key: 1, image: p1 },
  { key: 2, image: p2 },
  { key: 3, image: p3 },
  { key: 4, image: p4 },
];

const { width, height } = Dimensions.get("window");
const DOT_SIZE = 20;

const blurhash =
  "|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[";

let animatedPagerView: any = null;
const getAnimatedPagerView = () => {
  if (!animatedPagerView) {
    const PagerView = require("react-native-pager-view").default;
    animatedPagerView = Animated.createAnimatedComponent(PagerView);
  }
  return animatedPagerView;
};

export default function ViewPager() {
  const [currentPage, setCurrentPage] = React.useState(0);

  const pagination = (
    <View style={styles.pagination} pointerEvents="none">
      {sample.map((item, index) => (
        <View key={item.key} style={styles.paginationDotContainer}>
          <View
            style={[
              styles.paginationDot,
              currentPage === index && styles.paginationDotActive,
            ]}
          />
        </View>
      ))}
    </View>
  );

  if (Platform.OS === "web") {
    return (
      <View style={styles.container}>
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          style={styles.pagerView}
          scrollEventThrottle={16}
          onScroll={(e) =>
            setCurrentPage(Math.round(e.nativeEvent.contentOffset.x / width))
          }
        >
          {sample.map((item) => (
            <View key={item.key} style={{ width, height: height / 4 }}>
              <Image
                style={styles.image}
                source={item.image}
                placeholder={{ blurhash }}
                contentFit="cover"
                transition={1000}
              />
            </View>
          ))}
        </ScrollView>
        {pagination}
      </View>
    );
  }

  const AnimatedPagerView = getAnimatedPagerView();
  const scrollOffsetAnimatedValue = React.useRef(new Animated.Value(0)).current;
  const positionAnimatedValue = React.useRef(new Animated.Value(0)).current;

  return (
    <View style={styles.container}>
      <AnimatedPagerView
        initialPage={0}
        style={styles.pagerView}
        onPageSelected={(e: any) => setCurrentPage(e.nativeEvent.position)}
        onPageScroll={Animated.event(
          [
            {
              nativeEvent: {
                offset: scrollOffsetAnimatedValue,
                position: positionAnimatedValue,
              },
            },
          ],
          { useNativeDriver: true }
        )}
      >
        {sample.map((item) => (
          <View collapsable={false} key={item.key}>
            <Image
              style={styles.image}
              source={item.image}
              placeholder={{ blurhash }}
              contentFit="cover"
              transition={1000}
            />
          </View>
        ))}
      </AnimatedPagerView>
      {pagination}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: width,
    height: height / 4,
  },
  pagerView: { height: height / 4 },
  image: {
    width: width,
    height: height / 4,
  },
  pagination: {
    position: "absolute",
    right: width / 2 - DOT_SIZE * 2,
    bottom: 20,
    flexDirection: "row",
    height: DOT_SIZE,
    zIndex: 10,
  },
  paginationDot: {
    width: DOT_SIZE * 0.3,
    height: DOT_SIZE * 0.3,
    borderRadius: DOT_SIZE * 0.15,
    backgroundColor: "#88dfef",
  },
  paginationDotActive: {
    width: DOT_SIZE * 0.5,
    height: DOT_SIZE * 0.5,
    borderRadius: DOT_SIZE * 0.25,
    backgroundColor: "#0ea5e9",
  },
  paginationDotContainer: {
    width: DOT_SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
  paginationIndicator: {
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: DOT_SIZE / 2,
    borderWidth: 1,
    borderColor: "#00000030",
  },
});
