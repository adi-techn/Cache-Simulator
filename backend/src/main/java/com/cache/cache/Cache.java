package com.cache.cache;

import java.util.List;
import java.util.Map;

public interface Cache {
     int get(int key);
     void put(int key,int val);
}