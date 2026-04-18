package com.cache.cache;

import java.util.*;

public class LRUCache implements Cache{
     private int capacity;
     private LinkedList<Integer> dll;
     private HashMap<Integer,Integer> hm;

     public LRUCache(int cap){
          this.capacity=cap;
          this.dll=new LinkedList<>();
          this.hm=new HashMap<>();
     }

     public int get(int key){
          if(hm.containsKey(key)){
               dll.addLast(key);
               dll.remove(Integer.valueOf(key));
          }
          return hm.getOrDefault(key,-1);
     }

     private String evict="Nothing";

     public void put(int key,int value){
          if(hm.containsKey(key)){
               dll.remove(Integer.valueOf(key));
          }
          hm.put(key,value);
          dll.addLast(key);
          
          if(hm.size()>capacity){
               hm.remove(dll.getFirst());
               evict=String.valueOf(dll.getFirst());
               dll.removeFirst();
          }
     }

     // public void display(){
     //      System.out.print(hm);
     //      System.out.println("   =>   ("+evict+" got evicted last time by LRU Logic)");
     // }
     
     public String toString() {
        return hm.toString();
    }
}