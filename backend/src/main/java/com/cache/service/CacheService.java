// public class CacheService{
//      private Cache cache;

//      public void init(String type,int cap){
//           cache=new LRU(cap);
//           // if(type.equalsIgnoreCase("LRU")){
//           //      cache=new LRU(cap);
//           // }else{
//           //      cache=new LFU(cap);
//           // }
//      }
//      public void put(int key,int value){
//           cache.put(key,value);
//      }
//      public int get(int key){
//           return cache.get(key);
//      }
//      public void display(){
//           System.out.println(cache.hm);
//      }
// }

package com.cache.service;

import com.cache.cache.*;
import org.springframework.stereotype.Service;

@Service
public class CacheService {

    private Cache cache;

    public void init(String type, int capacity) {
        cache = new LRUCache(capacity);
        // if (type.equalsIgnoreCase("LRU"))
        //     cache = new LRUCache(capacity);
        // else
        //     cache = new LFUCache(capacity);
    }

    public void put(int key, int value) {
        cache.put(key, value);
    }

    public int get(int key) {
        return cache.get(key);
    }

    public String display() {
        return cache.toString();
    }
}