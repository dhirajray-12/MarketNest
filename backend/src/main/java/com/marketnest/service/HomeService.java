package com.marketnest.service;

import com.marketnest.model.Home;
import com.marketnest.model.HomeCategory;

import java.util.List;

public interface HomeService {

    Home creatHomePageData(List<HomeCategory> categories);

}
