import FeatherIcons from 'react-native-vector-icons/Feather';
import IoniconsIcons from 'react-native-vector-icons/Ionicons';
import FontAwesomeIcons from 'react-native-vector-icons/FontAwesome5';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import AntDesignIcons from 'react-native-vector-icons/AntDesign';

const Icons = ({name, size, color, style}) => {
  switch (name) {
    case 'eye':
      return (
        <FeatherIcons name="eye" size={size} color={color} style={style} />
      );
      break;
    case 'eye-off':
      return (
        <FeatherIcons name="eye-off" size={size} color={color} style={style} />
      );
      break;
    case 'notifications-red':
      return (
        <IoniconsIcons
          name="notifications-sharp"
          size={size}
          color={color}
          style={style}
        />
      );
      break;
    case 'mail':
      return (
        <IoniconsIcons name="mail" size={size} color={color} style={style} />
      );
      break;
    case 'notifications':
      return (
        <IoniconsIcons
          name="notifications"
          size={size}
          color={color}
          style={style}
        />
      );
      break;
    case 'edit-name':
      return (
        <MaterialIcons
          name="drive-file-rename-outline"
          size={size}
          color={color}
          style={style}
        />
      );
      break;
    case 'caret-right':
      return (
        <FontAwesomeIcons
          name="caret-right"
          size={size}
          color={color}
          style={style}
        />
      );
      break;

    case 'chevron-down':
      return (
        <FontAwesomeIcons
          name="chevron-down"
          size={size}
          color={color}
          style={style}
        />
      );
      break;

    case 'phone':
      return (
        <FontAwesomeIcons
          name="phone"
          size={size}
          color={color}
          style={style}
        />
      );
      break;

    case 'home-circle-outline':
      return (
        <MaterialCommunityIcons
          name="home-circle-outline"
          size={size}
          color={color}
          style={style}
        />
      );
      break;

    case 'file-text':
      return (
        <MaterialIcons name="history" size={size} color={color} style={style} />
      );
      break;

    case 'money-bill':
      return (
        <IoniconsIcons
          name="paper-plane-outline"
          size={size}
          color={color}
          style={style}
        />
      );
      break;

    case 'account-circle':
      return (
        <MaterialCommunityIcons
          name="account-circle-outline"
          size={size}
          color={color}
          style={style}
        />
      );
      break;

    case 'password':
      return (
        <MaterialCommunityIcons
          name="form-textbox-password"
          size={size}
          color={color}
          style={style}
        />
      );
      break;

    case 'help':
      return (
        <FeatherIcons
          name="help-circle"
          size={size}
          color={color}
          style={style}
        />
      );
      break;
    case 'logout':
      return (
        <MaterialIcons name="logout" size={size} color={color} style={style} />
      );
      break;

    case 'payments':
      return (
        <MaterialIcons
          name="payments"
          size={size}
          color={color}
          style={style}
        />
      );
      break;
    case 'arrowright':
      return (
        <AntDesignIcons
          name="arrowright"
          size={size}
          color={color}
          style={style}
        />
      );
      break;

    default:
      return <FeatherIcons name="x" size={30} color="#0D0" />;
  }
};

export default Icons;
