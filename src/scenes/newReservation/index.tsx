import * as React from 'react';
import { FlatList, StyleSheet, TouchableOpacity, View } from 'react-native';
import ScreenContainer from '@molecules/ScreenContainer';
import ScreenLayout from '@molecules/ScreenLayout';
import Spacing from '@styles/spacing';
import images from '@src/assets/images';
import AppColors from '@src/styles/colors';
import Header from '@molecules/Header';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import BottomModal from '@molecules/BottomModal';
import BottomBrandingLabel from '@src/components/molecules/BottomBrandingLabel';
import { scaleSize } from '@src/styles/mixins';
import Text from '@src/components/atoms/Text';
import { FontSize } from '@src/styles/typography';
import { localiseString } from '@src/locales';
import Button from '@src/components/atoms/Button';
import ModalListing from './ModalListing';
import { IResponse } from '@src/services/Common';
import { getAPI, postAPI } from '@src/services/API';
import EndPoints from '@src/services/EndPoints';
import Fonts from '@src/assets/fonts';
import SensitiveStorage from '@src/store/sensitive/SensitiveStorage';
import StatusInfo from '@src/components/molecules/StatusInfo';
import { setModalData, setReservationData } from '@src/store/redux/actions/Comman';
import ReservationInfo from '@src/components/molecules/ReservationInfo';
import MenuDescriptionModal from '@src/components/molecules/MenuDescriptionModal';
import { ToastHandler } from '@src/utils/ToastController';
import moment from 'moment';

function NewReservation() {
    const timerRef = React.useRef(null);
    const navigation: any = useNavigation();
    const dispatch = useDispatch();
    const selector = useSelector((event: any) => event.state);
    const companyData = selector.companyData;
    const verificationToken = selector.verificationToken;
    const [isLoading, setIsLoading] = React.useState(false);
    const [showLogoutModal, setLogoutModal] = React.useState(false);
    const [showDropDownModal, setShowDropDown] = React.useState(false);
    const [canteenList, setCanteenList] = React.useState([]);
    const [mealsList, setMealsList] = React.useState([]);
    const [dishList, setDishList] = React.useState([]);
    const [currentCanteenObject, setCurrentCanteen] = React.useState<any>({});
    const [currentMealObject, setCurrentMeal] = React.useState<any>({});
    const [currentDishObject, setDishCanteen] = React.useState<any>({});
    const [listData, setListData] = React.useState([]);
    const [selectedDay, setSelectedDay] = React.useState("");
    const [selectedDay1, setSelectedDay1] = React.useState("");
    const [daysList, setDaysList] = React.useState([]);
    const [authToken, setAuthToken] = React.useState("");
    const [showSuccessModal, setShowSuccessModal] = React.useState(false);
    const [showInfoModal, setShowInfoModal] = React.useState(false);
    const [selectedItem, setSelectedItem] = React.useState(null);
    const [showDishPopup, setShowDishPopup] = React.useState<any>(false);
    const [canBook, setCanBook] = React.useState(false);
    const [selectedDishes, setSelectedDishes] = React.useState([]);
    console.log("currentMealObject",currentMealObject);
    

    React.useEffect(() => {
        getCanteenList();
        return () => {
            if (timerRef.current) {
                clearTimeout(timerRef.current);
            }
        };
    }, []);

    React.useEffect(() => {
        getMealsList();
        // getDishList();
    }, [currentCanteenObject, currentMealObject]);

    React.useEffect(() => {
        if (selectedDay) {
            getDishList();
        }
    }, [selectedDay]);

    const getCanteenList = async () => {
        setIsLoading(true);
        const token: any = await SensitiveStorage.getEmployeeData();
        const body = {
            token: token?.username,
        };
        const response: IResponse = await postAPI(EndPoints.GET_CANTEENS, body);
        console.log("response280998",JSON.stringify(response));
        
        setIsLoading(false);
        if (response?.status === 200) {
            const defaultCanteen = response.data?.data.filter((item: any) => item.isDefault);
            setCurrentCanteen(defaultCanteen[0]);
            setCanteenList(response.data?.data)
            console.log("t1d", response.data?.data);
        };
    };

    const getMealsList = async () => {
        setIsLoading(true);
        const body = {
            idCanteen: currentCanteenObject?.idCanteen,
        }
        const response: IResponse = await postAPI(EndPoints.GET_MEALS, body);
        console.log("responseMeal123",JSON.stringify(response));
        
        setIsLoading(false);
        if (response?.status === 200) {
            setMealsList(response.data?.data)
            console.log("meals", response.data?.data);

        };
    };

    const getDishList = async () => {
        console.log("Going inside dish!");
        
        setIsLoading(true);
        const body = {
            idCanteen: currentCanteenObject?.idCanteen,
            idMealPeriod: currentMealObject?.idMealPeriod,
            selectedDate: selectedDay
        }
        const response: IResponse = await postAPI(EndPoints.GET_DISH, body);
        console.log("responseDish123",response);
        
        setIsLoading(false);
        if (response?.status === 200) {
            setDishList(response.data?.data)
            console.log("dish", response.data?.data);

        };
    };
    const handleLongPress = async (item: any) => {
        setIsLoading(true);
        const body = {
            idCanteen: currentCanteenObject?.idCanteen,
            idMealPeriod: currentMealObject?.idMealPeriod,
            date: item.date
        };
        const response = await postAPI(EndPoints.GET_MENU, body);
        if (response?.status === 200 && response.data.success) {
            console.log('fodi', response.data.data);
            const dishesForSpecificDay = response.data.data; 
            setSelectedDishes(dishesForSpecificDay);
            setShowDishPopup(true);
            setIsLoading(false);
        } else {
            console.error('Failed to fetch dish details:', response.errorCode);
            setIsLoading(false);
        }
    };

    const getDaysList = async (idMealPeriod: number) => {
        const token: any = await SensitiveStorage.getEmployeeData();
        setIsLoading(true);
        setAuthToken(token?.username);
        const body = {
            token: token?.username,
            idCanteen: currentCanteenObject?.idCanteen,
            idMealPeriod: idMealPeriod
        }
        const response: IResponse = await postAPI(EndPoints.GET_DAYS, body);
        setIsLoading(false);
        if (response?.status === 200) {
            setDaysList(response.data?.data);
        };
    };

    const onActionDropdown = (type: string) => {
        switch (type) {
            case "canteen":
                setListData(canteenList);
                break;
            case "meal":
                setListData(mealsList);
                break;
            case "dish":
                setListData(dishList);
                break;
            default:
                break;
        };
        setShowDropDown(true);
    };

    const onPressItem = (item: any) => {
        console.log("modi", item);

        if (item?.idCanteen) {
            setCurrentCanteen(item);
            setCurrentMeal({});
            setDaysList([]);
        };

        if (item?.idMealPeriod) {
            setCurrentMeal(item);
            setTimeout(() => {
                getDaysList(item?.idMealPeriod);
            }, 100);
        };
        if (item?.idDish) {
            setDishCanteen(item);
        };

        setShowDropDown(false);
    }

    const validateFields = () => {
        if (currentCanteenObject?.idCanteen && currentMealObject?.idMealPeriod && currentDishObject?.idDish && selectedDay) {
            return true;
        }
        return false;
    }

    const checkBookingAvailability = (passedDate: string) => {
        const currentTime = new Date();
        // Extracting hours, minutes, and seconds from the current time
        const currentHour = currentTime.getHours();
        const currentMinute = currentTime.getMinutes();
        const currentSec = currentTime.getSeconds();
        // Combining the passed date with the current time
        // Creating a new Date object using the passed date and current time components
        const year = parseInt(passedDate.substring(0, 4), 10);
        const month = parseInt(passedDate.substring(5, 7), 10) - 1; // Month is 0-indexed in JavaScript
        const day = parseInt(passedDate.substring(8, 10), 10);
        const dateTimeCombination = new Date(year, month, day, currentHour, currentMinute, currentSec);
        const reservationTime = new Date();
        const [hours, minutes, seconds] = currentMealObject.reservationLimitTime.split(':').map(Number);
        reservationTime.setHours(hours, minutes, seconds);
        const isSameDay = dateTimeCombination.toDateString() === reservationTime.toDateString();
        if (isSameDay && dateTimeCombination >= reservationTime) {
            setCanBook(false);
            return false;
        } else {
            setCanBook(true);
            return true;
        }
    };

    const onSubmitNewReservation = async () => {
        const isValid = validateFields();
        if (!isValid) {
            ToastHandler.showToast('danger', localiseString("newReservation.selectAllFields"));
            return;
        }
        const token: any = await SensitiveStorage.getEmployeeData();
        const body = {
            token: token?.username,
            idCanteen: currentCanteenObject?.idCanteen,
            reservationDate: selectedDay,
            idMealPeriod: currentMealObject?.idMealPeriod,
            idDish: currentDishObject?.idDish
        }
        setIsLoading(true);
        const response: IResponse = await postAPI(EndPoints.COMMIT_RESERVATION, body);
        setIsLoading(false);
        if (response?.status === 200) {
            const data = {
                reservation: {
                    canteen: currentCanteenObject?.name,
                    meal: currentMealObject?.name,
                    dish: currentDishObject?.name,
                    date: selectedDay,
                },
                status: "success",
                title: localiseString("newReservation.markSuccess"),
                subTitle: ""
            };
            dispatch(setModalData(data));
            setShowSuccessModal(true);
            timerRef.current = setTimeout(() => {
                onOKPress();
            }, 5000);
        } else {
            const data = {
                reservation: {},
                status: "error",
                title: localiseString("newReservation.markError"),
                subTitle: localiseString("newReservation.markErrorSubtitle")
            };
            dispatch(setModalData(data));
            setShowSuccessModal(true);
            timerRef.current = setTimeout(() => {
                setShowSuccessModal(false);
            }, 5000);
        }
    }

    const onOKPress = () => {
        setShowSuccessModal(false);
        navigation.goBack();
    }

    const onPressDay = (item: any) => {
        console.log("item :", item);
        if (item.dayStatus === 0) {
            const month = moment(item.date).format('MMMM');
            const dayOfWeek = moment(item.date).format('dddd');
            const localizedMonth = localiseString(month.toLowerCase());
            const localizedDayOfWeek = localiseString(dayOfWeek.toLowerCase());
            const formattedDate = `${moment(item.date).format('D')} ${localizedMonth} ${localizedDayOfWeek}`;
            console.log("formattedDate",formattedDate);
            

            const isAvailableForBooking = checkBookingAvailability(item?.date);
            if (isAvailableForBooking) {
                setSelectedItem(item);
                setSelectedDay(item.date);
                setSelectedDay1(formattedDate);
                
            } else {
                ToastHandler.showToast("danger", localiseString("newReservation.ReservationTimePeriod"))
            }
        }
        if (item.dayStatus === 1) {
            item.type = "closed"
            dispatch(setReservationData(item));
            setShowInfoModal(true);
        };
        if (item.dayStatus === 2) {
            item.reservation.canteen = currentCanteenObject.name;
            item.reservation.type = "info";
            item.reservation.date = item.date;
            dispatch(setReservationData(item.reservation));
            setShowInfoModal(true);
        };
    };

    const RenderDropdownButton = ({ title, onPress, buttonTitle }: any) => {
        return (
            <View style={styles.buttonMainView}>
                <Text
                    text={title}
                    textstyle={styles.buttonLabel} />
                <Button
                    title={buttonTitle}

                    rightImageSource={images.dropdown}
                    buttonStyle={styles.dropdownButton}
                    onPress={onPress}
                    titleStyle={styles.dropDownTitle}
                />
            </View>
        );
    };

    const renderDayItem = ({ item }: any) => {
        const currentDate = moment(new Date()).format("YYYY-MM-DD")
        const disableCurrentDay = currentDate === item?.date;
        const status = item.dayStatus;
        const backgroundColor = status === 0 ? AppColors.THEME : status === 1 ? AppColors.DARK_GRAY : AppColors.ORANGE;
        const month = localiseString(moment(item.date).format('MMMM').toLowerCase());
        const day = localiseString(moment(item.date).format('dddd').toLowerCase());
        const formattedDate = `${moment(item.date).format('D')} ${month}`;
      
        const formattedDay = `${day}`;
      
        return (
            <>
                <TouchableOpacity
                    style={[
                        styles.dayItem,
                        { backgroundColor: selectedItem === item ? AppColors.GREEN_SUCCESS : backgroundColor },
                    ]}
                    onLongPress={() => { handleLongPress(item); }}
                    onPress={() => { onPressDay(item); }}
                >
                    <Text text={formattedDate} fontSize={13} color={AppColors.WHITE} numberOfLines={2} textstyle={styles.dateTextStyle} />
                    <Text lineHeight={18} text={formattedDay} fontSize={13} color={AppColors.WHITE} numberOfLines={1} textstyle={styles.dateTextStyle} />
                </TouchableOpacity>
                <MenuDescriptionModal
                    showView={showDishPopup && selectedDishes.length > 0}
                    close={() => setShowDishPopup(false)}
                    selectedDishes={selectedDishes}
                />
            </>
        );
    };


    const emptyDaysList = () => {
        return (
            <Text text={localiseString('newReservation.noDaysAvailable')} textAlign="left" />
        );
    };

    return (
        <ScreenContainer
            backgroundType={'image'}
            backgroundImage={images.login_BG}
            showLoaderModal={isLoading}>
            <ScreenLayout
                paddingHorizontal={Spacing.SCALE_20}
                paddingTop={Spacing.SCALE_24}
                contentContainerStyle={styles.container}
                header={<Header
                    leftText={companyData?.companyName}
                    showRightElements={true}
                    title={''}
                    navigation={navigation}
                    showLanguageButton={true}
                    onPressLogout={() => {
                        setLogoutModal(true);
                    }}
                />}>
                <Text
                    text={localiseString('newReservation.newMarking')}
                    fontSize={FontSize._24}
                    primaryColor />

                <RenderDropdownButton
                    title={localiseString('newReservation.canteen')}
                    buttonTitle={currentCanteenObject?.name}
                    onPress={() => { onActionDropdown("canteen") }} />
                <RenderDropdownButton
                    title={localiseString('newReservation.meal')}
                    buttonTitle={currentMealObject?.name}
                    onPress={() => { onActionDropdown("meal") }} />

                <Text
                    text={localiseString("newReservation.reserDay") + " : " + selectedDay1}
                    textstyle={[styles.buttonLabel,
                    { marginTop: Spacing.SCALE_10 }]}
                />
                <FlatList
                    style={{ maxHeight: daysList?.length > 0 ? scaleSize(145) : scaleSize(50) }}
                    data={daysList}
                    keyExtractor={(item, index) => index?.toString()}
                    renderItem={renderDayItem}
                    numColumns={4}
                    ListEmptyComponent={emptyDaysList}
                />
                <RenderDropdownButton
                    title={localiseString('newReservation.dish')}
                    buttonTitle={currentDishObject?.name}
                    onPress={() => { onActionDropdown("dish") }} />

                <Button
                    buttonStyle={styles.submitButton}
                    title={localiseString("newReservation.submit")}
                    onPress={onSubmitNewReservation} />

                <BottomBrandingLabel />
            </ScreenLayout>
            <BottomModal
                isVisible={showLogoutModal}
                navigation={navigation}
                onClose={() => {
                    setLogoutModal(false);
                }}
            />
            <ModalListing
                isVisible={showDropDownModal}
                listingData={listData}
                onClose={() => { setShowDropDown(false) }}
                onPressItem={onPressItem} />
            <StatusInfo showView={showSuccessModal} close={onOKPress} />
            <ReservationInfo showView={showInfoModal} close={() => { setShowInfoModal(false) }} />
        </ScreenContainer>
    );
}

export default NewReservation;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: AppColors.WHITE_OPACITY,
        width: '100%',
    },
    dropdownButton: {
        width: '100%',
        borderRadius: Spacing.SCALE_16,
        borderWidth: 1,
        paddingStart: Spacing.SCALE_10,
        borderColor: AppColors.THEME,
        backgroundColor: AppColors.WHITE_OPACITY_4,
        marginTop: Spacing.SCALE_8,
        height: scaleSize(55),
        flexDirection: "row",
        justifyContent: "space-between"
    },
    buttonLabel: {
        textAlign: "left",
        color: AppColors.THEME,
        fontSize: Spacing.SCALE_16,
        fontWeight: "600",
        fontFamily: Fonts.semiBold
    },
    buttonMainView: {
        marginTop: Spacing.SCALE_10,
    },
    dayItem: {
        backgroundColor: AppColors.GREY,
        height: scaleSize(65),
        width: "22%",
        justifyContent: "center",
        alignItems: "center",
        margin: "1.6%",
        alignSelf: "center",
        borderRadius: 15,
        // borderWidth:2
    },
    dateTextStyle: {
        textAlign: "center",
        fontSize: 13,
        color: AppColors.WHITE,
        // borderWidth:2
    },
    submitButton: {
        alignSelf: "center",
        marginTop: Spacing.SCALE_30,
        // minHeight:50
    },
    dropDownTitle: {
        textAlign: "left",
        color: AppColors.THEME,
        fontSize: Spacing.SCALE_16,
        fontFamily: Fonts.regular
    },
});
