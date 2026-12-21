(function () {
    'use strict';

    angular.module('ariaNg').filter('readableVolume', ['$filter', function ($filter) {
        var units = [ 'B', 'KiB', 'MiB', 'GiB' ];
        var defaultFractionSize = 2;

        var getAutoFractionSize = function (value) {
            if (value < 1) {
                return 2;
            } else if (value < 10) {
                return 1;
            } else {
                return 0;
            }
        };

        return function (value, fractionSize) {
            var unit = units[0];
            var actualFractionSize = defaultFractionSize;
            var autoFractionSize = false;

            if (angular.isNumber(fractionSize)) {
                actualFractionSize = fractionSize;
            } else if (fractionSize === 'auto') {
                autoFractionSize = true;
            }

            if (!value) {
                value = 0;
            }

            if (!angular.isNumber(value)) {
                value = parseInt(value);
            }

            var getFractionSize = function (value) {
                return autoFractionSize ? getAutoFractionSize(value) : actualFractionSize;
            };

            // compare the value as it will be shown, so 1048575 bytes is 1.00 MiB, not 1,024.00 KiB
            for (var i = 1; i < units.length; i++) {
                if (Number(value.toFixed(getFractionSize(value))) >= 1024) {
                    value = value / 1024;
                    unit = units[i];
                } else {
                    break;
                }
            }

            actualFractionSize = getFractionSize(value);

            value = $filter('number')(value, actualFractionSize);

            return value + ' ' + unit;
        };
    }]);
}());
