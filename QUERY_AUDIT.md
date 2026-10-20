#1. Eliminate Over-Fetching Across Bookmark, Tag, and User APIs
=> Current Problem:bookmark,tag and user api's now selecting and returning unnesasary data
=> Solution: Refactor queries to selec and return only requried data

#2 Resolve N+1 Query Pattern in Bookmark Tag Associations
=> Current Problem:The GET /bookmarks listing endpoint fetches bookmarks then to link the assosiated tag detail we use seprate query for each bookmark.
=> Proposed Solution: insted of that with LEFT JOIN link all three table together so i can get assosiated tag detail in same query and make tags object with json_build_object

#3 Add B-Tree Index on user_id to Optimize User Data Lookups
=> Current Problem: Right now as i am not using index so filtering bookmarks and tags by user_id currently forces PostgreSQL to perform sequential full-table scanswhen which slow down the process
=> Proposed Solution: we will use index on userId so it create Tree shape that will return result more quickly
