import * as React from 'react';
import { Alert, FlatList, Image, StyleSheet, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import ScreenContainer from '@molecules/ScreenContainer';
import ScreenLayout from '@molecules/ScreenLayout';
import Spacing from '@styles/spacing';
import images from '@src/assets/images';
import AppColors from '@src/styles/colors';
import Header from '@molecules/Header';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import BottomModal from '@molecules/BottomModal';
import BottomBrandingLabel from '@src/components/molecules/BottomBrandingLabel';
import { margin, scaleSize } from '@src/styles/mixins';
import Text from '@src/components/atoms/Text';
import { FontSize, LineHeight } from '@src/styles/typography';
import Fonts from '@src/assets/fonts';
import moment from 'moment';
import EndPoints from '@src/services/EndPoints';
import { IResponse } from '@src/services/Common';
import { postAPI } from '@src/services/API';
import SensitiveStorage from '@src/store/sensitive/SensitiveStorage';
import { RouteName, StackName } from '@src/navigation/RouteName';
import ReservationInfo from '@src/components/molecules/ReservationInfo';
import { setReservationData } from '@src/store/redux/actions/Comman';
import { localiseString } from '@src/locales';

function Dashboard() {
  const navigation: any = useNavigation();
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const selector = useSelector((event: any) => event.state);
  const companyData = selector.companyData;
  const [isLoading, setIsLoading] = React.useState(false);
  const [showLogoutModal, setLogoutModal] = React.useState(false);
  const [reservationList, setReservationList] = React.useState([]);
  const [showInfoModal, setShowInfoModal] = React.useState(false);
  const INVALID_USER = "not a valid user"

  React.useEffect(() => {
    getReservationList();
  }, [isFocused]);

  const getReservationList = async () => {
    const token: any = await SensitiveStorage.getEmployeeData();
    setIsLoading(true);
    const body = {
      token: token.username,
      startDate: moment(new Date()).format("yyyy-MM-DD"),
      endDate: moment(new Date()).format("yyyy-MM-DD")
    }
    const response: IResponse = await postAPI(EndPoints.GET_RESERVATION_LIST, body);
    setIsLoading(false);
    if (response?.data?.success) {
      const reservations = response?.data?.data?.filter((reserv: any) => reserv?.isCanceled === false)
      setReservationList(reservations);
    } else if (!response?.data?.success && response?.data?.errorCode === INVALID_USER) {
      Alert.alert(localiseString("dashboard.invalidUserTitle"), localiseString("dashboard.invalidUserMessage"), [
        { text: 'OK', onPress: () => logoutUser() },
      ])
    }
  };

  const logoutUser = async () => {
    SensitiveStorage.clearCompanyKeychain();
    navigation.replace(StackName.Auth);
  }

  const onClickReservation = (item: any) => {
    item.type = "info"
    dispatch(setReservationData(item));
    setShowInfoModal(true);
  };

  const navigateToNewReservation = () => {
    navigation.navigate(RouteName.NewReservation);
  };

  const renderReservationItem = ({ item }: any) => {
    const icon = item?.dish?.image  ?{uri: item?.dish?.image} : images.defaultDish;

    
    return (
      <TouchableOpacity
        onPress={() => { onClickReservation(item) }}
        style={styles.listItem}>
        <Image
          // defaultSource={images.defaultDish}
          source={icon}
          style={styles.dishImage} />

        <View style={{ marginStart: Spacing.SCALE_10 }}>
          <Text text={item.canteen} textstyle={styles.listItemText} />
          <Text text={item.meal} textstyle={styles.listItemText} />
          <Text text={item.dish?.name} textstyle={styles.listItemText} />
        </View>
      </TouchableOpacity>
    )
  };

  const renderEmptyList = () => {
    if (isLoading) {
      return null;
    }
    return (
      <Text text={localiseString("dashboard.noReservation")} textstyle={styles.emptyListText} />
    );
  };

  return (
    <ScreenContainer
      backgroundType={'image'}
      backgroundImage={images.login_BG}
      showLoaderModal={isLoading}>
      <ScreenLayout
        paddingHorizontal={Spacing.SCALE_20}
        contentContainerStyle={styles.container}
        header={
          <Header
            leftText={companyData?.companyName}
            showRightElements={true}
            title={''}
            navigation={navigation}
            showLanguageButton={true}
            onPressLogout={() => {
              setLogoutModal(true);
            }}
          />
        }>


        <View style={styles.textStyle}>
          <Text  
        text={`${localiseString(moment(new Date()).format("dddd").toLowerCase())} \n${moment(new Date()).format("D")} ${localiseString(moment(new Date()).format("MMMM").toLowerCase())} ${moment(new Date()).format("YYYY")}`}
          // text={localiseString(`${moment(new Date()).format("dddd")}`.toLowerCase()) + "\n" + localiseString(`${moment(new Date()).format("MMMM")}`.toLowerCase()) + " "+ (`${moment(new Date()).format("D,YYYY")}`)}
          textAlign={"left"}
          fontSize={FontSize._24}
          primaryColor
          lineHeight={LineHeight._36}
           />

        </View>
        
        <FlatList
          data={reservationList}
          keyExtractor={(item, index) => index.toString()}
          renderItem={renderReservationItem} 
          style={{ maxHeight: "70%" }}
          ListEmptyComponent={renderEmptyList}
        />

        <TouchableOpacity
          onPress={navigateToNewReservation}
          style={styles.plusButton}>
          <Image
            source={images.blueEllipse} />
          <Image
            source={images.plus}
            style={styles.plusIcon} />
        </TouchableOpacity>

        <BottomBrandingLabel />
      </ScreenLayout>
      <BottomModal
        isVisible={showLogoutModal}
        navigation={navigation}
        onClose={() => {
          setLogoutModal(false);
        }}
      />
      <ReservationInfo showView={showInfoModal} close={() => { setShowInfoModal(false) }} />
    </ScreenContainer>
  );
}

export default Dashboard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.WHITE_OPACITY,
    width: '100%',
  },

  textStyle:{
    marginTop:scaleSize(10)
  },

  plusButton: {
    height: scaleSize(80),
    width: scaleSize(80),
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    bottom: "15%",
    alignSelf: "center"
  },
  plusIcon: {
    height: scaleSize(32),
    width: scaleSize(32),
    position: "absolute",
    alignSelf: "center",
    top: "25%"
  },
  dishImage: {
    height: scaleSize(80),
    width: scaleSize(80),
  },
  listItemText: {
    fontFamily: Fonts.bold,
    fontSize: FontSize._14,
    textAlign: "left",
    color: AppColors.THEME,
    lineHeight: 28
  },
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: Spacing.SCALE_20
  },
  emptyListText: {
    color: AppColors.THEME,
    fontSize: FontSize._20,
    textAlign: "center",
    marginTop: "50%",
    fontWeight: "700"
  }
});
