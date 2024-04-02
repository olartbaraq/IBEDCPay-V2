import FeatherIcons from 'react-native-vector-icons/Feather';
import IoniconsIcons from 'react-native-vector-icons/Ionicons';
import FontAwesomeIcons from 'react-native-vector-icons/FontAwesome5';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import AntDesignIcons from 'react-native-vector-icons/AntDesign';
import FoundationIcons from 'react-native-vector-icons/Foundation';
import EntypoIcons from 'react-native-vector-icons/Entypo';

const Icons = ({name, size, color, style}) => {
  switch (name) {
    case 'book-bookmark':
      return (
        <FoundationIcons
          name="book-bookmark"
          size={size}
          color={color}
          style={style}
        />
      );
      break;
    case 'eye':
      return (
        <FeatherIcons name="eye" size={size} color={color} style={style} />
      );
      break;
    case 'share':
      return (
        <EntypoIcons name="share" size={size} color={color} style={style} />
      );
      break;
    case 'eye-off':
      return (
        <FeatherIcons name="eye-off" size={size} color={color} style={style} />
      );
      break;
    case 'menu':
      return (
        <FeatherIcons name="menu" size={size} color={color} style={style} />
      );
      break;
    case 'arrow-up-right':
      return (
        <FeatherIcons
          name="arrow-up-right"
          size={size}
          color={color}
          style={style}
        />
      );
      break;
    case 'copy':
      return (
        <FeatherIcons name="copy" size={size} color={color} style={style} />
      );
      break;
    case 'lock':
      return (
        <FeatherIcons name="lock" size={size} color={color} style={style} />
      );
      break;
    case 'book-open':
      return (
        <FeatherIcons
          name="book-open"
          size={size}
          color={color}
          style={style}
        />
      );
      break;
    case 'arrow-down-left':
      return (
        <FeatherIcons
          name="arrow-down-left"
          size={size}
          color={color}
          style={style}
        />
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
    case 'person':
      return (
        <IoniconsIcons name="person" size={size} color={color} style={style} />
      );
      break;
    case 'wallet':
      return (
        <IoniconsIcons
          name="wallet-outline"
          size={size}
          color={color}
          style={style}
        />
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
    case 'electric-meter':
      return (
        <MaterialIcons
          name="electric-meter"
          size={size}
          color={color}
          style={style}
        />
      );
      break;
    case 'more':
      return (
        <MaterialIcons
          name="more-horiz"
          size={size}
          color={color}
          style={style}
        />
      );
      break;
    case 'toggle-off':
      return (
        <MaterialIcons
          name="toggle-off"
          size={size}
          color={color}
          style={style}
        />
      );
      break;
    case 'toggle-on':
      return (
        <MaterialIcons
          name="toggle-on"
          size={size}
          color={color}
          style={style}
        />
      );
      break;
    case 'feedback':
      return (
        <MaterialIcons
          name="feedback"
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
    case 'chevron-up':
      return (
        <FontAwesomeIcons
          name="chevron-up"
          size={size}
          color={color}
          style={style}
        />
      );
      break;
    case 'chevron-right':
      return (
        <FontAwesomeIcons
          name="chevron-right"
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

    case 'money':
      return (
        <FontAwesomeIcons
          name="money-bill"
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
    case 'bank':
      return (
        <MaterialCommunityIcons
          name="bank-outline"
          size={size}
          color={color}
          style={style}
        />
      );
      break;

    case 'fingerprint':
      return (
        <MaterialCommunityIcons
          name="fingerprint"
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

    case 'policy':
      return (
        <MaterialIcons name="policy" size={size} color={color} style={style} />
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
    case 'account-settings':
      return (
        <MaterialCommunityIcons
          name="account-settings"
          size={size}
          color={color}
          style={style}
        />
      );
      break;
    case 'FAQ':
      return (
        <MaterialCommunityIcons
          name="frequently-asked-questions"
          size={size}
          color={color}
          style={style}
        />
      );
      break;

    case 'subject':
      return (
        <MaterialCommunityIcons
          name="subtitles-outline"
          size={size}
          color={color}
          style={style}
        />
      );
      break;
    case 'send-circle-outline':
      return (
        <MaterialCommunityIcons
          name="send-circle-outline"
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

    case 'close':
      return <FeatherIcons name="x" size={size} color={color} style={style} />;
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
    case 'carryout':
      return (
        <AntDesignIcons
          name="carryout"
          size={size}
          color={color}
          style={style}
        />
      );
      break;
    case 'delete':
      return (
        <AntDesignIcons name="delete" size={size} color={color} style={style} />
      );
      break;
    case 'arrowleft':
      return (
        <AntDesignIcons
          name="arrowleft"
          size={size}
          color={color}
          style={style}
        />
      );
      break;
    case 'debit-card':
      return (
        <AntDesignIcons
          name="creditcard"
          size={size}
          color={color}
          style={style}
        />
      );
      break;
    case 'profile':
      return (
        <AntDesignIcons
          name="profile"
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
