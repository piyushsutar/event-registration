var app = angular.module("eventApp", []);

app.controller("eventController", function($scope){

$scope.events = [];

$scope.registerEvent = function(){

$scope.events.push({
name: $scope.event.name,
email: $scope.event.email,
eventname: $scope.event.eventname
});

$scope.event = {};

};

});
