import { Pressable, StyleProp, Text, ViewStyle } from "react-native";

interface ButtonProps {
  title?: string
  onPress?: () => void
  style?: StyleProp<ViewStyle>
}

const checkPress = (onPress?: () => void) => {
  if (onPress) {
    onPress()
  } else {
    alert("button has no function(s)")
  }
}

export const Button = ({ title, onPress, style }: ButtonProps) => {
  const handlePress = () => checkPress(onPress)
  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        pressed && styles.buttonPressed,
        style
      ]}
      onPress={handlePress}
    >
      <Text style={styles.buttonText}>{title || "click me!"}</Text>
    </Pressable>
  );
}

const Outline = ({ title, onPress, style }: ButtonProps) => {
  const handlePress = () => checkPress(onPress)

  return (
    <Pressable
      style={({ pressed }) => [
        styles.outline,
        pressed && styles.outlinePressed,
        style
      ]}
      onPress={handlePress}
    >
      {({ pressed }) => (
        <Text
          style={[
            styles.outlineText,
            pressed && styles.outlineTextPressed
          ]}
        >
        Outline Button
        </Text>
      )}
    </Pressable>
  )
}

const Danger = ({title, onPress}: ButtonProps) => {
  const handlePress = () => checkPress(onPress)
  
  return (
    <Pressable
      style={({ pressed }) => [
        styles.danger,
        pressed && styles.buttonPressed,
      ]}
      onPress={handlePress}
    >
      <Text style={styles.dangerText}>Danger Button</Text>
    </Pressable>
  )
}

const styles = {
  button: {
    backgroundColor: '#29a58d',
    padding: 10,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: '#29a58d',
    elevation: 5,
    justifyContent: "center" as const,
    alignItems: "center" as const
  },
  buttonPressed: {
    elevation: 0,
    opacity: 0.75,
  },
  buttonText: {
    fontWeight: "500" as const,
    color: "white"
  },

  danger: {
    backgroundColor: '#a52929',
    padding: 10,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: '#a52929',
    elevation: 5,
    justifyContent: "center" as const,
    alignItems: "center" as const
  },
  dangerText: {
    fontWeight: "500" as const,
    color: "white"
  },
  dangerPressed: {
    elevation: 0,
    opacity: 0.75,
  },

  outline: {
    borderColor: "#29a58d",
    borderWidth: 2,
    borderRadius: 5,
    padding: 10,
    justifyContent: "center" as const,
    alignItems: "center" as const
  },
  outlinePressed: {
    backgroundColor: "#29a58d",
    opacity: 0.75,
  },
  outlineText: {
    fontWeight: "500" as const,
    color: "#29a58d"
  },
  outlineTextPressed: {
    color: "white"
  }
}

Button.Outline = Outline
Button.Danger = Danger
export default Button;