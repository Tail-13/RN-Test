import { useRef, useState } from "react"
import { Animated, StyleSheet, View } from "react-native"
import Button from "./button"

export const Input = () => {
    const scaleAnim = useRef(new Animated.Value(1)).current
    const [isShrink, setIsShrink] = useState(false)
    const shrinkText = () => {
        setIsShrink((prev) => !prev)
        if (!isShrink) {
            Animated.timing(scaleAnim, {
                toValue: 1,
                duration: 500,
                useNativeDriver: true
            }).start()
        } else {
            Animated.timing(scaleAnim, {
                toValue: 2,
                duration: 500,
                useNativeDriver: true
            }).start()
        }
    }

    return (
        <View style={styles.container}>
            <Animated.Text
                style={{ transform: [{scale: scaleAnim}] }}
            >
                help
            </Animated.Text>
            <Button 
            title="sh"
            onPress={shrinkText}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {

    }
})

export default Input