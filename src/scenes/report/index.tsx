/* eslint-disable react-native/no-inline-styles */
/* eslint-disable react-hooks/exhaustive-deps */
import * as React from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import ScreenContainer from '@molecules/ScreenContainer';
import ScreenLayout from '@molecules/ScreenLayout';
import Spacing from '@styles/spacing';
import images from '@assets/images';
import { scaleSize } from '@styles/mixins';
import AppColors from '@styles/colors';
import Header from '@molecules/Header';
import { localiseString } from '@src/locales';
import Text from '@atoms/Text';
import { FontSize, LineHeight } from '@styles/typography';
import { useNavigation } from '@react-navigation/native';
import { IResponse } from '@services/Common';
import { postAPI } from '@services/API';
import EndPoints from '@services/EndPoints';
import moment from 'moment';
import { useDispatch, useSelector } from 'react-redux';
import BottomModal from '@molecules/BottomModal';
import SensitiveStorage from '@src/store/sensitive/SensitiveStorage';
import { retrieveCurrentLang } from '@src/store/local/LocalStorage';
import BottomBrandingLabel from '@src/components/molecules/BottomBrandingLabel';
import BookingAction from '@src/components/molecules/BookingAction';
import { setBookingData, setModalData } from '@src/store/redux/actions/Comman';
import StatusInfo from '@src/components/molecules/StatusInfo';
import Calendar from './Calendar';
import { ToastHandler } from '@src/utils/ToastController';
import Helpers from '@src/utils/Helpers';

function Report() {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const selector = useSelector((event: any) => event.state);
  const companyData = selector.companyData;
  const empData = selector.employeeData;
  const icon =  empData?.ProfileImage ? {uri: empData?.ProfileImage} : images.avatar;
  const langCode = selector?.currentLang;
  const [isLoading, setLoading] = React.useState(false);
  const [selectedDate, setSelectedDate] = React.useState(new Date());
  const [reportData, setReportData] = React.useState([]);
  const [currentLang, setCurrentLang] = React.useState('');
  const [showLogoutModal, setLogoutModal] = React.useState(false);
  const [listType, setListType] = React.useState(1);
  const [reservationList, setReservationList] = React.useState([]);
  const [consumptionsList, setConsumptionsList] = React.useState([]);
  const [currentItem, setCurrentItem] = React.useState<any>({});
  const [showSuccessModal, setShowSuccessModal] = React.useState(false);
  const [showCalendar, setShowCalendar] = React.useState(false);
  const [endDate, setEndDate] = React.useState(new Date());

  React.useEffect(() => {
    if (langCode) {
      setCurrentLang(langCode);
    } else {
      initLanguage();
    }
  }, [langCode]);

  React.useEffect(() => {
    getConsumptionsList(selectedDate);
    const next7Date = Helpers.getLastDay()
    console.log("next7Date :", next7Date);
    setEndDate(next7Date);
  }, []);

  const initLanguage = async () => {
    const lang = await retrieveCurrentLang();
    setCurrentLang(lang?.langCode);
  };

  const getReservationList = async (date: any) => {
    const token: any = await SensitiveStorage.getEmployeeData();
    setLoading(true);
    const body = {
      token: token.username,
      startDate: moment(date).format("yyyy-MM-DD"),
      endDate: moment(endDate).format("yyyy-MM-DD")
    }
    const response: IResponse = await postAPI(EndPoints.GET_RESERVATION_LIST, body);
    setLoading(false);
    if (response?.status === 200) {
      setReservationList(response.data?.data?.reverse());
    }
  };

  const getConsumptionsList = async (date: any) => {
    const token: any = await SensitiveStorage.getEmployeeData();
    setLoading(true);
    const body = {
      token: token.username,
      startDate: moment(date).format("yyyy-MM-DD"),
      endDate: moment(endDate).format("yyyy-MM-DD")
    }
    const response: IResponse = await postAPI(EndPoints.GET_CONSUMPTIONS_LIST, body);
    setLoading(false);
    if (response?.status === 200) {
      setConsumptionsList(response.data?.data.reverse());
    }
  };

  const handlePickerState = React.useCallback(
    (value: any) => setShowCalendar(value),
    [],
  );

  const onActionFilterButton = (type: number) => {
    setListType(type);
    if (type === 1) {
      getConsumptionsList(selectedDate);
    } else {
      getReservationList(selectedDate);
    }
  }

  const onDeleteRestore = (item: any) => {
    const currentDate = moment(new Date()).format("YYYY-MM-DD");

    if (currentDate < item?.date) {
      console.log("Current date is before previous date.");
      setCurrentItem(item);
      if (item?.isCanceled) {
        dispatch(setBookingData({ showView: true, type: 'restore' }));
      } else {
        dispatch(setBookingData({ showView: true, type: 'delete' }));
      }
      return;
    }

    if (currentDate > item?.date) {
      console.log("Current date is after previous date.");
      ToastHandler.showToast("danger", localiseString("report.deletePast"));
      return;
    }
    if (currentDate === item?.date) {
      setCurrentItem(item);
      if (item?.isCanceled) {
        dispatch(setBookingData({ showView: true, type: 'restore' }));
      } else {
        dispatch(setBookingData({ showView: true, type: 'delete' }));
      }
    }
  }

  const onPressYes = (type: string) => {
    if (type === 'delete') {
      deleteApiCall();
    } else {
      restoreApiCall()
    }
  }

  const closeModal = () => {
    dispatch(setBookingData({ showView: false, type: '' }));
  }

  const deleteApiCall = async () => {
    const body = {
      reservationId: currentItem?.reservationId,
      mode: 0
    }
    const response: IResponse = await postAPI(EndPoints.CANCEL_RESERVATION, body);
    setLoading(false);
    if (response?.status === 200) {
      closeModal();
      const data = {
        reservation: {},
        status: "success",
        title: localiseString('report.deleteSuccess'),
        subTitle: ""
      };
      dispatch(setModalData(data));
      console.log("data :", data);
      setTimeout(() => {
        setShowSuccessModal(true);
      }, 500);
    }
  }

  const restoreApiCall = async () => {
    const body = {
      reservationId: currentItem?.reservationId,
      mode: 1
    }
    const response: IResponse = await postAPI(EndPoints.CANCEL_RESERVATION, body);
    setLoading(false);
    if (response?.status === 200) {
      closeModal();
      const data = {
        reservation: {},
        status: "success",
        title: localiseString('report.restoreSuccess'),
        subTitle: ""
      };
      dispatch(setModalData(data));
      setTimeout(() => {
        setShowSuccessModal(true);
      }, 500);
    }
  }

  const onOKPress = () => {
    setShowSuccessModal(false);
    if (listType === 1) {
      getConsumptionsList(selectedDate);
    } else {
      getReservationList(selectedDate);
    }
  }

  const onSelectDate = (date: any) => {
    setShowCalendar(false);
    console.log("date :", date.date?.toString());
    setSelectedDate(date.date?.toString());
    if (listType === 1) {
      getConsumptionsList(date.date?.toString());
    } else {
      getReservationList(date.date?.toString());
    }
  }

  const renderReportItem = ({ item }: any) => {
    return (
      <View style={[styles.flexRow, styles.reportView]}>
        {item?.isCanceled ? <View style={styles.cancelledView}></View> : null}
        <Text
          text={moment(item?.date).format('DD-MM-YYYY')}
          numberOfLines={2}
          textstyle={styles.reportText}
        />
        <Text
          text={item?.canteen}
          numberOfLines={2}
          textstyle={styles.reportText}
        />
        <Text
          text={ item?.dish?.name ? item?.meal + "\n" + item?.dish?.name : item?.meal}
          numberOfLines={2}
          textstyle={styles.reportText}
        />
        {listType === 2 && <TouchableOpacity onPress={() => { onDeleteRestore(item); }}>
          <Image source={item?.isCanceled ? images.restore : images.trash} style={styles.iconStyle} />
        </TouchableOpacity>}
      </View>
    );
  };

  const renderHeader = () => {
    return (
      <View style={styles.flexRow}>
        <TouchableOpacity
          onPress={() => { onActionFilterButton(1) }}
          style={[styles.flexRow, styles.filterButton,
          { backgroundColor: listType === 1 ? AppColors.THEME : AppColors.GRAY_BG }]}>
          <Image source={images.spoons} />
          <Text text={localiseString("report.consumption")} textstyle={styles.filterButtonTitle} />
        </TouchableOpacity>
        <View style={styles.buttonSaprator}></View>
        <TouchableOpacity
          onPress={() => { onActionFilterButton(2) }}
          style={[styles.flexRow, styles.filterButton,
          { backgroundColor: listType === 2 ? AppColors.THEME : AppColors.GRAY_BG }]}>
          <Image source={images.menu} />
          <Text text={localiseString("report.reservation")} textstyle={styles.filterButtonTitle} />
        </TouchableOpacity>
      </View>
    );
  };

  const renderEmptyItem = () => {
    return (
      <View style={styles.listEmpty}>
        <Text
          text={localiseString('report.noDataFound')}
          textstyle={[styles.headerText, { width: '100%' }]}
        />
      </View>
    );
  };

  const renderCalendarView = () => {
    return (
      <View style={styles.datePickerView}>
        <Image source={images.calendar} style={styles.calendarIcon} />
        <TouchableOpacity
          onPress={handlePickerState}
          style={styles.monthView}>
          <Text
            text={moment(selectedDate).format('YYYY-MM-DD') + " to " + moment(endDate).format('YYYY-MM-DD')}
            color={AppColors.DARK_GRAY}
            weight={'700'}
            lineHeight={18}
          />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={handlePickerState}
          style={styles.monthView}>
          <Image source={images.downArrow} style={styles.downArrow} />
        </TouchableOpacity>
      </View>
    )
  };

  return (
    <ScreenContainer
      backgroundType={'image'}
      backgroundImage={images.login_BG}
      showLoaderModal={isLoading}>
      <ScreenLayout
        paddingHorizontal={Spacing.SCALE_28}
        paddingBottom={Spacing.SCALE_20}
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
        <Image
          source={icon}
          style={styles.profileView}
        />
        <Text
          text={`${empData?.Name}\n${empData?.Id}`}
          fontSize={FontSize._16}
          lineHeight={LineHeight._24}
          color={AppColors.THEME_TEXT}
          weight={'700'}
          marginTop={scaleSize(10)}
        />

        {renderCalendarView()}
        {renderHeader()}

        <FlatList
          style={{ maxHeight: scaleSize(300) }}
          data={listType === 2 ? reservationList : consumptionsList}
          keyExtractor={(item, index) => index?.toString()}
          renderItem={renderReportItem}
          ListEmptyComponent={renderEmptyItem}
        />

        <BottomModal
          isVisible={showLogoutModal}
          navigation={navigation}
          onClose={() => {
            setLogoutModal(false);
          }}
        />
        <BottomBrandingLabel />
      </ScreenLayout>
      <BookingAction onPress={onPressYes} close={closeModal} />
      <StatusInfo showView={showSuccessModal} close={onOKPress} />
      <Calendar
        selectedDate={selectedDate}
        showView={showCalendar}
        onPress={onSelectDate}
        close={() => { setShowCalendar(false); }} />
    </ScreenContainer>
  );
}

export default Report;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.WHITE_OPACITY,
    alignItems: 'center',
    width: '100%',
  },
  flexRow: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
  },
  profileView: {
    height: scaleSize(85),
    width: scaleSize(85),
    marginTop: scaleSize(20),
    borderRadius: scaleSize(45),
  },
  datePickerView: {
    flexDirection: 'row',
    maxWidth: '70%',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginBottom: Spacing.SCALE_8,
    marginTop: Spacing.SCALE_10,
  },
  monthView: {
    borderWidth: 2,
    borderColor: AppColors.DARK_GRAY,
    paddingStart: 4,
    paddingEnd: 4,
    marginStart: 10,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: AppColors.WHITE,
  },
  calendarIcon: {
    height: scaleSize(24),
    width: scaleSize(24),
  },
  downArrow: {
    height: scaleSize(10),
    width: scaleSize(10),
    backgroundColor: AppColors.WHITE,
  },
  reportText: {
    fontWeight: '700',
    lineHeight: LineHeight._24,
    color: AppColors.DARK_GRAY,
    width: '26%',
    fontSize: FontSize._12,
    textAlign: "left",
  },
  headerText: {
    fontWeight: '700',
    lineHeight: LineHeight._24,
    color: AppColors.WHITE,
    fontSize: FontSize._16,
    width: '26%',
  },
  reportView: {
    backgroundColor: AppColors.WHITE,
    padding: Spacing.SCALE_14,
    width: '100%',
    marginTop: Spacing.SCALE_4,
    alignItems: "center"
  },
  listEmpty: {
    backgroundColor: AppColors.RED,
    padding: 14,
    width: '100%',
    marginTop: Spacing.SCALE_20,
  },
  filterButtonTitle: {
    color: AppColors.WHITE,
    fontSize: FontSize._16,
    lineHeight: LineHeight._24,
    fontWeight: '700',
    marginStart: Spacing.SCALE_8,
  },
  filterButton: {
    height: scaleSize(50),
    width: "47%",
    backgroundColor: AppColors.THEME,
    justifyContent: "center",
    alignItems: "center"
  },
  buttonSaprator: {
    width: 1,
    height: scaleSize(50),
    backgroundColor: AppColors.THEME
  },
  iconStyle: {
    height: scaleSize(24),
    width: scaleSize(24),
    marginEnd: Spacing.SCALE_8
  },
  cancelledView: {
    width: 6, 
    height: "150%", 
    backgroundColor: AppColors.ORANGE, 
    position: "absolute",
  }
});
